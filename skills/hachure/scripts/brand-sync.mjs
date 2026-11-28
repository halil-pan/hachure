#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createHash, randomUUID } from 'node:crypto';
import { hostname } from 'node:os';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const skill = fileURLToPath(new URL('../', import.meta.url));
const check = (value, code, message) => { if (!value) throw Object.assign(new Error(message), { code }); };
const hash = text => createHash('sha256').update(text).digest('hex');
const json = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const within = (root, file) => { const r = path.relative(root, file); return r !== '..' && !r.startsWith(`..${path.sep}`) && !path.isAbsolute(r); };
function referenceFiles(directory = 'references') {
  return fs.readdirSync(path.join(skill, directory), { withFileTypes: true })
    .sort((a, b) => a.name.localeCompare(b.name, 'en'))
    .flatMap(entry => {
      const relative = `${directory}/${entry.name}`;
      return entry.isDirectory() ? referenceFiles(relative) : entry.isFile() ? [relative] : [];
    });
}
const policyHash = () => hash(['SKILL.md', ...referenceFiles()].map(f => `${f}\0${fs.readFileSync(path.join(skill, f), 'utf8')}`).join('\0'));
const profile = () => json(path.join(skill, 'references/brand.json'));
const catalog = () => json(path.join(skill, 'references/products.json')).products;

function git(root, args, optional = false) {
  const env = { ...process.env, GIT_TERMINAL_PROMPT: '0' };
  for (const name of ['GIT_DIR','GIT_WORK_TREE','GIT_COMMON_DIR','GIT_INDEX_FILE','GIT_OBJECT_DIRECTORY','GIT_NAMESPACE']) delete env[name];
  try { return execFileSync('git', ['-C', root, ...args], { encoding: 'utf8', env, timeout: 15000, stdio: ['ignore','pipe','pipe'] }).trim(); }
  catch (error) { if (optional) return null; throw Object.assign(new Error(`无法检查 Git 仓库：${root}`), { code: 'GIT_REPOSITORY_REQUIRED' }); }
}
function repoName(url) {
  const ssh = /^git@github\.com:([^\s]+)$/.exec(url);
  const u = ssh ? null : new URL(url);
  check(ssh || u.hostname === 'github.com', 'INVALID_REPOSITORY', '产品清单只接受明确的 GitHub 仓库地址');
  return (ssh ? ssh[1] : u.pathname).replace(/^\//,'').replace(/\/$/,'').replace(/\.git$/,'').toLowerCase();
}
function context(root, product) {
  root = fs.realpathSync(path.resolve(root));
  check(fs.realpathSync(git(root, ['rev-parse','--show-toplevel'])) === root, 'CHECKOUT_ROOT_REQUIRED', '本地映射必须指向产品仓库根目录');
  check(repoName(git(root, ['remote','get-url','origin'])) === repoName(product.repository), 'REPOSITORY_MISMATCH', '本地 origin 与登记的产品不一致');
  return { root, repository: product.repository, branch: git(root, ['symbolic-ref','--quiet','--short','HEAD'], true), head: git(root, ['rev-parse','--verify','HEAD'], true), common: fs.realpathSync(git(root, ['rev-parse','--path-format=absolute','--git-common-dir'])) };
}
function readme(root, relative, product) {
  check(typeof relative === 'string' && product.readmes?.includes(relative) && /\.md$/i.test(relative), 'UNREGISTERED_FILE', '只能修改该产品已登记的 Markdown README');
  check(!path.isAbsolute(relative) && !relative.split(/[\\/]/).some(p => p === '..' || p === '.git'), 'UNSAFE_PATH', 'README 路径不能越出仓库');
  const file = path.resolve(root, relative);
  check(within(root, file) && fs.existsSync(file), 'FILE_MISSING', '已登记的 README 不存在或越界');
  const stat = fs.lstatSync(file);
  check(stat.isFile() && !stat.isSymbolicLink() && fs.realpathSync(file) === file, 'SYMLINK_NOT_SUPPORTED', '保留链接或特殊文件，请通过产品自身工作流处理');
  check(stat.size <= 1024 * 1024, 'FILE_TOO_LARGE', 'README 超过批量助手的 1 MiB 限制');
  const text = new TextDecoder('utf-8', { fatal: true }).decode(fs.readFileSync(file));
  return { file, text, mode: stat.mode & 0o777 };
}
function render(text, product, brand) {
  check(typeof text === 'string', 'INVALID_RECIPE', '替换内容必须是字符串');
  const values = { productName: product.name, repository: product.repository.replace(/\/$/,''), githubOwner: brand.identity.githubOwner };
  return text.replace(/\{\{([^}]+)\}\}/g, (_, key) => { check(Object.hasOwn(values,key), 'UNKNOWN_VARIABLE', `未知模板变量：${key}`); return values[key]; });
}
function change(text, operation, product, brand) {
  const eol = text.includes('\r\n') ? '\r\n' : '\n';
  const normalize = value => render(value, product, brand).replace(/\r?\n/g, eol);
  if (operation.op === 'replace') {
    const find = normalize(operation.find); const replace = normalize(operation.replace); const count = operation.expectedMatches ?? 1;
    check(find && Number.isInteger(count) && count > 0, 'INVALID_RECIPE', '查找内容不能为空，expectedMatches 必须为正整数');
    const actual = text.split(find).length - 1;
    if (actual === 0 && replace && text.includes(replace)) return text;
    check(actual === count, 'MATCH_COUNT', `原文匹配 ${actual} 次，预期 ${count} 次；保留文件并人工核对`);
    return text.split(find).join(replace);
  }
  check(operation.op === 'upsert-block' && /^[a-z0-9][a-z0-9_-]{0,63}$/.test(operation.id ?? ''), 'INVALID_RECIPE', '不支持的操作或块 ID');
  const start = `<!-- hl-brand:block:${operation.id} -->`; const end = `<!-- /hl-brand:block:${operation.id} -->`;
  const a = text.split(start).length - 1; const b = text.split(end).length - 1;
  check((a === 0 && b === 0) || (a === 1 && b === 1 && text.indexOf(end) > text.indexOf(start)), 'MALFORMED_BLOCK', '管理标记不完整、重复或顺序错误');
  const body = normalize(operation.content).replace(/(?:\r?\n)+$/,'');
  const block = [start, body, end].join(eol);
  return a ? text.slice(0,text.indexOf(start)) + block + text.slice(text.indexOf(end) + end.length) : text.replace(/(?:\r?\n)+$/,'') + eol + eol + block + eol;
}
function summary(plan) {
  return { brandVersion: plan.brandVersion, files: plan.files.map(f => ({ project: f.project, root: f.root, file: f.relative, changed: f.beforeHash !== f.afterHash, beforeHash: f.beforeHash, afterHash: f.afterHash })) };
}
function makePlan(options) {
  const products = catalog(); const brand = profile();
  const ids = options.all ? products.map(p => p.id) : (options.project ?? []);
  check(ids.length && new Set(ids).size === ids.length && !(options.all && options.project?.length), 'PROJECT_SELECTION_REQUIRED', '请选择 --project ID，或明确使用 --all；不要重复选择');
  check(options.recipe && options.out, 'ARGUMENT_REQUIRED', 'plan 需要 --recipe FILE 和 --out FILE');
  const recipe = json(path.resolve(options.recipe));
  check(recipe.schemaVersion === 1 && Array.isArray(recipe.changes) && recipe.changes.length, 'INVALID_RECIPE', 'recipe 需要 schemaVersion 1 和非空 changes');
  const mapping = options.roots ? json(path.resolve(options.roots)) : fs.existsSync(path.join(skill,'local-products.json')) ? json(path.join(skill,'local-products.json')) : {};
  const plan = { schemaVersion: 1, brandVersion: brand.brandVersion, policyHash: policyHash(), createdAt: new Date().toISOString(), files: [] };
  const targets = new Set();
  for (const name of ids) {
    const product = products.find(p => p.id === name);
    check(product, 'UNKNOWN_PRODUCT', `产品未登记：${name}`); check(typeof mapping[name] === 'string', 'CHECKOUT_MISSING', `缺少本地目录映射：${name}`);
    const repo = context(mapping[name], product); const edits = new Map();
    for (const operation of recipe.changes) {
      for (const relative of operation.file ? [operation.file] : product.readmes) {
        const current = edits.get(relative) ?? readme(repo.root, relative, product);
        if (!('before' in current)) current.before = current.text;
        current.text = change(current.text, operation, product, brand); edits.set(relative,current);
      }
    }
    for (const [relative, edit] of edits) {
      check(!targets.has(edit.file), 'DUPLICATE_TARGET', '同一个 README 被多个产品重复选中'); targets.add(edit.file);
      plan.files.push({ project: product.id, ...repo, relative, mode: edit.mode, before: edit.before, after: edit.text, beforeHash: hash(edit.before), afterHash: hash(edit.text) });
    }
  }
  const out = path.resolve(options.out);
  check(plan.files.every(f => !within(f.root,out)), 'PLAN_INSIDE_PRODUCT', '计划包含本地内容和路径，请保存在产品仓库之外');
  fs.mkdirSync(path.dirname(out), { recursive:true });
  fs.writeFileSync(out, JSON.stringify(plan,null,2) + '\n', { flag:'wx', mode:0o600 });
  return { plan: out, ...summary(plan) };
}
function atomicWrite(file, text, mode) {
  const temporary = path.join(path.dirname(file), `.hl-brand-${randomUUID()}.tmp`);
  try { fs.writeFileSync(temporary,text,{mode,flag:'wx'}); fs.renameSync(temporary,file); }
  finally { fs.rmSync(temporary,{force:true}); }
}
function applyPlan(file) {
  const plan = json(path.resolve(file)); const products = catalog();
  check(plan.schemaVersion === 1 && Array.isArray(plan.files), 'INVALID_PLAN', '计划格式无效');
  check(plan.policyHash === policyHash(), 'POLICY_CHANGED', '共享规范已变化，请重新生成计划');
  const locks = []; const written = []; const pending = []; const token = randomUUID(); const targetPaths = new Set();
  const inspect = item => {
    const product = products.find(p => p.id === item.project);
    check(product && product.repository === item.repository, 'PRODUCT_CHANGED', '产品登记信息已变化');
    const repo = context(item.root, product);
    check(repo.branch === item.branch && repo.head === item.head && repo.common === item.common, 'CHECKOUT_CHANGED', '计划后分支、提交或仓库身份变化，请重新计划');
    check(typeof item.before === 'string' && typeof item.after === 'string' && hash(item.before) === item.beforeHash && hash(item.after) === item.afterHash, 'INVALID_PLAN', '计划内容与哈希不一致');
    const current = readme(repo.root,item.relative,product);
    check(hash(current.text) === item.beforeHash || hash(current.text) === item.afterHash, 'FILE_CHANGED', '计划后 README 已变化，整批保留，请重新计划');
    return { ...current, repo };
  };
  try {
    // Inspect every target before writing any file; lock only this helper's operations.
    for (const item of plan.files) {
      const current = inspect(item);
      check(!targetPaths.has(current.file), 'DUPLICATE_TARGET', '计划重复包含同一文件'); targetPaths.add(current.file);
      pending.push({item,current});
    }
    for (const common of [...new Set(pending.map(p => p.current.repo.common))].sort()) {
      const lock = path.join(common,'hl-brand.lock');
      try { fs.mkdirSync(lock); } catch { throw Object.assign(new Error(`品牌文档正在更新，先检查锁：${lock}`), {code:'PRODUCT_LOCKED'}); }
      locks.push(lock); fs.writeFileSync(path.join(lock,'owner.json'),JSON.stringify({pid:process.pid,host:hostname(),token}),{mode:0o600});
    }
    for (const {item} of pending) inspect(item);
    for (const {item} of pending) {
      const current = inspect(item);
      if (hash(current.text) === item.afterHash) continue;
      atomicWrite(current.file,item.after,current.mode); written.push(item);
    }
    return { ...summary(plan), changed: written.length, unchanged: plan.files.length - written.length, committed:false, pushed:false };
  } catch (error) {
    const preserved = [];
    for (const item of written.reverse()) {
      try { const current=inspect(item); if (hash(current.text) === item.afterHash) atomicWrite(current.file,item.before,current.mode); else preserved.push(item.project); }
      catch { preserved.push(item.project); }
    }
    if (preserved.length) error.rollbackPreserved = preserved;
    throw error;
  } finally {
    for (const lock of locks.reverse()) {
      try { if (json(path.join(lock,'owner.json')).token === token) fs.rmSync(lock,{recursive:true}); } catch {}
    }
  }
}
try {
  const {values:v,positionals:p}=parseArgs({allowPositionals:true,strict:true,options:{help:{type:'boolean'},recipe:{type:'string'},out:{type:'string'},project:{type:'string',multiple:true},all:{type:'boolean'},roots:{type:'string'}}});
  if(v.help || !p.length) console.log('brand-sync plan --recipe FILE --project ID [--project ID...] --out FILE [--roots FILE]\nbrand-sync plan --recipe FILE --all --out FILE\nbrand-sync apply PLAN.json');
  else {
    check((p[0]==='plan' && p.length===1) || (p[0]==='apply' && p.length===2 && Object.keys(v).length===0),'INVALID_ARGUMENTS','请使用 plan 或 apply，见 --help');
    console.log(JSON.stringify({ok:true,data:p[0]==='plan'?makePlan(v):applyPlan(p[1])},null,2));
  }
} catch(error) {
  console.error(JSON.stringify({ok:false,error:{code:error.code ?? 'BRAND_SYNC_FAILED',message:error.message,rollbackPreserved:error.rollbackPreserved}})); process.exitCode=2;
}
