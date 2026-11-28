import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const original = fileURLToPath(new URL('../', import.meta.url));
function fixture(t) {
  const root = fs.mkdtempSync(path.join(tmpdir(), 'hachure-package-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  for (const name of ['brand.json', 'LICENSE', 'guidelines', 'tokens', 'scripts', 'skills']) {
    fs.cpSync(path.join(original, name), path.join(root, name), {
      recursive: true,
      filter: file => !['local-products.json', '.git', 'node_modules', '.DS_Store'].includes(path.basename(file)),
    });
  }
  const build = (args = [], expected = 0) => {
    const result = spawnSync(process.execPath, [path.join(root, 'scripts/build-skill.mjs'), ...args], { encoding: 'utf8', cwd: root });
    assert.equal(result.status, expected, result.stdout + result.stderr);
    return result;
  };
  return { root, skill: path.join(root, 'skills/hachure'), build };
}

test('checking stale sources is read-only; rebuilding preserves private and authored files', t => {
  const f = fixture(t);
  f.build(['--check']);
  const privateFile = path.join(f.skill, 'local-products.json');
  const authoredFile = path.join(f.skill, 'references/products.json');
  const authored = fs.readFileSync(authoredFile);
  fs.writeFileSync(privateFile, '{"private":"local-only"}\n');
  const source = path.join(f.root, 'tokens/colors.json');
  const snapshot = path.join(f.skill, 'references/tokens/colors.json');
  const previousSnapshot = fs.readFileSync(snapshot);
  const tokens = JSON.parse(fs.readFileSync(source, 'utf8'));
  tokens.pendingRoles.push('future-role');
  fs.writeFileSync(source, JSON.stringify(tokens, null, 2) + '\n');
  f.build(['--check'], 1);
  assert.deepEqual(fs.readFileSync(snapshot), previousSnapshot);
  f.build();
  f.build(['--check']);
  assert.ok(JSON.parse(fs.readFileSync(snapshot, 'utf8')).pendingRoles.includes('future-role'));
  assert.equal(fs.readFileSync(privateFile, 'utf8'), '{"private":"local-only"}\n');
  assert.deepEqual(fs.readFileSync(authoredFile), authored);
  const manifest = JSON.parse(fs.readFileSync(path.join(f.skill, 'references/manifest.json'), 'utf8'));
  assert.ok(manifest.files.every(file => !file.path.includes('local-products')));
});

test('removing a canonical guideline removes only its generated snapshot', t => {
  const f = fixture(t);
  const source = path.join(f.root, 'guidelines/temporary.md');
  const snapshot = path.join(f.skill, 'references/guidelines/temporary.md');
  fs.writeFileSync(source, '# Temporary guideline\n');
  f.build();
  assert.ok(fs.existsSync(snapshot));
  fs.rmSync(source);
  f.build(['--check'], 1);
  assert.ok(fs.existsSync(snapshot));
  f.build();
  assert.equal(fs.existsSync(snapshot), false);
  assert.ok(fs.existsSync(path.join(f.skill, 'references/batch-updates.md')));
  f.build(['--check']);
});
