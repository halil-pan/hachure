import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const source = fileURLToPath(new URL('../', import.meta.url));
function fixture(t) {
  const root = fs.mkdtempSync(path.join(tmpdir(), 'hachure-colors-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  for (const name of ['brand.json', 'tokens']) fs.cpSync(path.join(source, name), path.join(root, name), { recursive: true });
  fs.mkdirSync(path.join(root, 'scripts'), { recursive: true });
  for (const name of ['check-content.mjs', 'contrast.mjs']) {
    fs.copyFileSync(path.join(source, 'scripts', name), path.join(root, 'scripts', name));
  }
  fs.mkdirSync(path.join(root, 'skills/hachure'), { recursive: true });
  fs.writeFileSync(path.join(root, 'skills/hachure/SKILL.md'), '---\nname: hachure\ndescription: Test color validation.\n---\n');
  return {
    run: () => spawnSync(process.execPath, [path.join(root, 'scripts/check-content.mjs')], { encoding: 'utf8' }),
    change: edit => {
      const file = path.join(root, 'tokens/colors.json');
      const colors = JSON.parse(fs.readFileSync(file, 'utf8'));
      edit(colors); fs.writeFileSync(file, JSON.stringify(colors));
    },
  };
}

test('base theme passes, but white text on the light-blue dark-theme button is rejected', t => {
  const f = fixture(t), initial = f.run();
  assert.equal(initial.status, 0, initial.stderr);
  f.change(colors => { colors.themes.dark.onPrimary = 'backgroundLight'; });
  const invalid = f.run();
  assert.equal(invalid.status, 1);
  assert.match(invalid.stderr, /dark onPrimary\/primary contrast/);
});

test('a semantic theme role cannot reference an absent color token', t => {
  const f = fixture(t);
  f.change(colors => { colors.themes.light.foreground = 'missing-color'; });
  const invalid = f.run();
  assert.equal(invalid.status, 1);
  assert.match(invalid.stderr, /Unknown color token for light.foreground/);
});
