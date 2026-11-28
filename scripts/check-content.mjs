#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const readJson = relative => JSON.parse(fs.readFileSync(path.join(root, relative), 'utf8'));
const errors = [];
const check = (name, run) => { try { run(); } catch (error) { errors.push(`${name}: ${error.message}`); } };

check('brand.json', () => {
  const brand = readJson('brand.json');
  assert.equal(brand.schemaVersion, 2);
  assert.equal(brand.name, 'Hachure');
  assert.match(brand.brandVersion, /^\d+\.\d+\.\d+$/);
  for (const [role, file] of [['colors', 'colors'], ['fonts', 'typography'], ['layout', 'layout']]) {
    const source = `tokens/${file}.json`;
    assert.equal(brand.visual[role].source, source);
    const tokens = readJson(source);
    assert.equal(tokens.schemaVersion, 1);
    assert.ok(['pending', 'confirmed'].includes(tokens.status), 'Token status must be pending or confirmed');
    assert.equal(tokens.status, brand.visual[role].status);
    assert.ok(tokens.values && typeof tokens.values === 'object' && !Array.isArray(tokens.values));
    assert.ok(Array.isArray(tokens.pendingRoles));
    assert.equal(new Set(tokens.pendingRoles).size, tokens.pendingRoles.length, 'Pending roles must be unique');
    assert.ok(tokens.pendingRoles.every(name => typeof name === 'string' && !Object.hasOwn(tokens.values, name)));
    if (tokens.status === 'pending') assert.deepEqual(tokens.values, {}, 'Pending placeholders must not provide approved values');
    if (tokens.status === 'confirmed') assert.ok(Object.keys(tokens.values).length > 0, 'Confirmed token files need values');
  }
});

check('Skill entry', () => {
  assert.equal(fs.existsSync(path.join(root, 'SKILL.md')), false, 'The repository root must not be a second skill entry');
  const text = fs.readFileSync(path.join(root, 'skills/hachure/SKILL.md'), 'utf8');
  assert.match(text, /^---\nname: hachure\ndescription: .+\n---/);
});

function files(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    if (['.git', 'node_modules', 'work', 'plans', 'dist', '.cache'].includes(entry.name)) return [];
    const file = path.join(directory, entry.name);
    return entry.isDirectory() ? files(file) : entry.isFile() ? [file] : [];
  });
}
let links = 0;
for (const file of files(root).filter(file => file.endsWith('.md'))) {
  const text = fs.readFileSync(file, 'utf8').replace(/^```[^\n]*\n[\s\S]*?^```\s*$/gm, '');
  for (const match of text.matchAll(/\[[^\]]*\]\(([^\s)]+)(?:\s+"[^"]*")?\)/g)) {
    let target = match[1];
    if (/^(?:[a-z][\w+.-]*:|#|\/)/i.test(target)) continue;
    target = decodeURIComponent(target.replace(/[?#].*$/, ''));
    if (!target) continue;
    links++;
    check(path.relative(root, file), () => assert.ok(fs.existsSync(path.resolve(path.dirname(file), target)), `Missing local link: ${target}`));
  }
}
if (errors.length) {
  console.error(errors.join('\n'));
  process.exitCode = 1;
} else console.log(`Content metadata and ${links} local Markdown links checked.`);
