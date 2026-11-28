import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const original = fileURLToPath(new URL('../skills/hachure/',import.meta.url));
const git = (root,...args) => { const r=spawnSync('git',['-C',root,...args],{encoding:'utf8'}); assert.equal(r.status,0,r.stderr); return r.stdout.trim(); };
function fixture(t,count=2) {
  const parent=process.env.HL_BRAND_TEST_TMP ?? tmpdir(); fs.mkdirSync(parent,{recursive:true});
  const base=fs.realpathSync(fs.mkdtempSync(path.join(parent,'hl-brand-test-'))); t.after(()=>fs.rmSync(base,{recursive:true,force:true}));
  const skill=path.join(base,'skill'); fs.cpSync(original,skill,{recursive:true,filter:p=>!['local-products.json','.git','node_modules'].includes(path.basename(p))});
  const products=[]; const roots={}; const files=[];
  for(let i=1;i<=count;i++) {
    const root=path.join(base,`product ${i}`); fs.mkdirSync(root); git(root,'init','-b','main');
    const product={id:`product-${i}`,name:`Product ${i}`,repository:`https://github.com/halil-pan/brand-fixture-${i}`,readmes:['README.md'],website:null};
    git(root,'remote','add','origin',product.repository+'.git');
    const file=path.join(root,'README.md'); fs.writeFileSync(file,`# Product ${i}\n\nOld common text.\n`);
    products.push(product); roots[product.id]=root; files.push(file);
  }
  fs.writeFileSync(path.join(skill,'references/products.json'),JSON.stringify({schemaVersion:1,products}));
  fs.writeFileSync(path.join(skill,'local-products.json'),JSON.stringify(roots));
  const recipe=path.join(base,'recipe.json'); const plan=path.join(base,'plan.json');
  const call=(args,status=0)=>{
    const r=spawnSync(process.execPath,[path.join(skill,'scripts/brand-sync.mjs'),...args],{encoding:'utf8',cwd:base});
    assert.equal(r.status,status,r.stdout+'\n'+r.stderr); return JSON.parse(status?r.stderr:r.stdout);
  };
  const create=(changes,extra=[])=>{ fs.writeFileSync(recipe,JSON.stringify({schemaVersion:1,changes})); return call(['plan','--recipe',recipe,...products.flatMap(p=>['--project',p.id]),'--out',plan,...extra]); };
  return {base,skill,products,roots,files,recipe,plan,call,create};
}
const replace={op:'replace',find:'Old common text.',replace:'New shared text.'};
const block={op:'upsert-block',id:'feedback',content:'## Feedback\n\n{{productName}}: {{repository}}/issues'};

test('planning is read-only, applying a selected multi-product batch is repeatable and never commits',t=>{
  const f=fixture(t); const originals=f.files.map(p=>fs.readFileSync(p,'utf8'));
  f.create([block]); assert.deepEqual(f.files.map(p=>fs.readFileSync(p,'utf8')),originals);
  assert.equal(f.call(['apply',f.plan]).data.changed,2);
  for(let i=0;i<f.files.length;i++) {
    const text=fs.readFileSync(f.files[i],'utf8'); assert.ok(text.startsWith(originals[i].trimEnd())); assert.ok(text.includes(`Product ${i+1}:`));
    assert.ok(text.includes(f.products[i].repository+'/issues')); assert.equal(git(f.roots[f.products[i].id],'branch','--show-current'),'main');
    const commit=spawnSync('git',['-C',f.roots[f.products[i].id],'rev-parse','--verify','HEAD']); assert.notEqual(commit.status,0);
  }
  assert.equal(f.call(['apply',f.plan]).data.changed,0);
});
test('exact replacements preserve product-specific paragraphs',t=>{
  const f=fixture(t,1); fs.appendFileSync(f.files[0],'\nUnique project instructions.\n');
  f.create([replace]); f.call(['apply',f.plan]); const text=fs.readFileSync(f.files[0],'utf8');
  assert.ok(text.includes('New shared text.')); assert.ok(text.includes('Unique project instructions.'));
});
test('one stale README blocks all writes in the batch',t=>{
  const f=fixture(t); f.create([replace]); fs.appendFileSync(f.files[1],'\nNew user edit.\n');
  assert.equal(f.call(['apply',f.plan],2).error.code,'FILE_CHANGED');
  assert.ok(fs.readFileSync(f.files[0],'utf8').includes('Old common text.')); assert.ok(fs.readFileSync(f.files[1],'utf8').includes('New user edit.'));
});
test('changed policy invalidates an existing plan',t=>{
  const f=fixture(t,1); f.create([replace]); const file=path.join(f.skill,'references/brand.json'); const p=JSON.parse(fs.readFileSync(file,'utf8')); p.brandVersion='0.2.0'; fs.writeFileSync(file,JSON.stringify(p));
  assert.equal(f.call(['apply',f.plan],2).error.code,'POLICY_CHANGED'); assert.ok(fs.readFileSync(f.files[0],'utf8').includes('Old common text.'));
});
test('ambiguous replacement counts refuse the plan without modifying files',t=>{
  const f=fixture(t,1); fs.appendFileSync(f.files[0],'Old common text.\n'); fs.writeFileSync(f.recipe,JSON.stringify({schemaVersion:1,changes:[replace]}));
  assert.equal(f.call(['plan','--recipe',f.recipe,'--project','product-1','--out',f.plan],2).error.code,'MATCH_COUNT'); assert.equal(fs.existsSync(f.plan),false);
});
test('malformed managed blocks are retained and reported',t=>{
  const f=fixture(t,1); fs.appendFileSync(f.files[0],'\n<!-- hl-brand:block:feedback -->\n'); fs.writeFileSync(f.recipe,JSON.stringify({schemaVersion:1,changes:[block]}));
  assert.equal(f.call(['plan','--recipe',f.recipe,'--project','product-1','--out',f.plan],2).error.code,'MALFORMED_BLOCK');
});
test('existing managed blocks update in place without removing outside content',t=>{
  const f=fixture(t,1); fs.appendFileSync(f.files[0],'\n<!-- hl-brand:block:feedback -->\nold body\n<!-- /hl-brand:block:feedback -->\n\nKeep this footer.\n');
  f.create([block]); f.call(['apply',f.plan]); const text=fs.readFileSync(f.files[0],'utf8');
  assert.equal(text.split('<!-- hl-brand:block:feedback -->').length,2); assert.ok(text.endsWith('Keep this footer.\n')); assert.ok(!text.includes('old body'));
});
test('no project selection never means all projects',t=>{
  const f=fixture(t); fs.writeFileSync(f.recipe,JSON.stringify({schemaVersion:1,changes:[block]}));
  assert.equal(f.call(['plan','--recipe',f.recipe,'--out',f.plan],2).error.code,'PROJECT_SELECTION_REQUIRED');
});
test('local repository identity must match the registered product',t=>{
  const f=fixture(t,1); git(f.roots['product-1'],'remote','set-url','origin','https://github.com/other/other.git'); fs.writeFileSync(f.recipe,JSON.stringify({schemaVersion:1,changes:[block]}));
  assert.equal(f.call(['plan','--recipe',f.recipe,'--project','product-1','--out',f.plan],2).error.code,'REPOSITORY_MISMATCH');
});
test('registered traversal paths still cannot write outside a repository',t=>{
  const f=fixture(t,1); f.products[0].readmes=['../outside.md']; fs.writeFileSync(path.join(f.skill,'references/products.json'),JSON.stringify({schemaVersion:1,products:f.products})); fs.writeFileSync(f.recipe,JSON.stringify({schemaVersion:1,changes:[block]}));
  assert.equal(f.call(['plan','--recipe',f.recipe,'--project','product-1','--out',f.plan],2).error.code,'UNSAFE_PATH');
});
test('symlink README targets are not replaced',t=>{
  const f=fixture(t,1); const outside=path.join(f.base,'outside.md'); fs.writeFileSync(outside,'external'); fs.rmSync(f.files[0]); fs.symlinkSync(outside,f.files[0]); fs.writeFileSync(f.recipe,JSON.stringify({schemaVersion:1,changes:[block]}));
  assert.equal(f.call(['plan','--recipe',f.recipe,'--project','product-1','--out',f.plan],2).error.code,'SYMLINK_NOT_SUPPORTED'); assert.equal(fs.readFileSync(outside,'utf8'),'external');
});
test('branch changes after planning do not silently redirect edits',t=>{
  const f=fixture(t,1); f.create([replace]); git(f.roots['product-1'],'symbolic-ref','HEAD','refs/heads/other');
  assert.equal(f.call(['apply',f.plan],2).error.code,'CHECKOUT_CHANGED');
});
test('another batch lock is preserved rather than forced open',t=>{
  const f=fixture(t,1); f.create([replace]); const lock=path.join(f.roots['product-1'],'.git','hl-brand.lock'); fs.mkdirSync(lock); fs.writeFileSync(path.join(lock,'owner.json'),JSON.stringify({token:'external'}));
  assert.equal(f.call(['apply',f.plan],2).error.code,'PRODUCT_LOCKED'); assert.ok(fs.existsSync(lock));
});

test('changed bundled tokens invalidate an existing plan',t=>{
  const f=fixture(t,1); f.create([replace]);
  const file=path.join(f.skill,'references/tokens/colors.json');
  const tokens=JSON.parse(fs.readFileSync(file,'utf8')); tokens.pendingRoles.push('new-role');
  fs.writeFileSync(file,JSON.stringify(tokens));
  assert.equal(f.call(['apply',f.plan],2).error.code,'POLICY_CHANGED');
  assert.ok(fs.readFileSync(f.files[0],'utf8').includes('Old common text.'));
});

test('a standalone installed skill can plan and apply with an external local mapping',t=>{
  const f=fixture(t,1);
  fs.rmSync(path.join(f.skill,'local-products.json'));
  assert.equal(fs.existsSync(path.join(f.base,'brand.json')),false);
  const rootsFile=path.join(f.base,'external-roots.json');
  fs.writeFileSync(rootsFile,JSON.stringify(f.roots));
  f.create([block],['--roots',rootsFile]);
  assert.equal(f.call(['apply',f.plan]).data.changed,1);
  assert.ok(fs.readFileSync(f.files[0],'utf8').includes(f.products[0].repository+'/issues'));
  assert.equal(fs.existsSync(path.join(f.skill,'local-products.json')),false);
});
