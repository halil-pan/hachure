#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { contrast, luminance } from './contrast.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const readJson = relative => JSON.parse(fs.readFileSync(path.join(root, relative), 'utf8'));
const errors = [];
const checkedContrasts = [];
const checkedNonText = [];
const check = (name, run) => { try { run(); } catch (error) { errors.push(`${name}: ${error.message}`); } };
const surfaces = ['background', 'subtle'];
const primaryStates = ['primary', 'primaryHover', 'primaryActive'];
const textPairs = [
  ['foreground', 'background'], ['onSubtle', 'subtle'],
  ...surfaces.map(surface => ['textMuted', surface]),
  ...primaryStates.flatMap(state => [['onPrimary', state], ...surfaces.map(surface => [state, surface])]),
  ['disabledText', 'disabledFill'],
  ...['success', 'warning', 'error'].map(status => [status, `${status}Fill`]),
];
const nonTextPairs = ['border', 'focusRing'].flatMap(role => surfaces.map(surface => [role, surface]));
const checkedRoles = new Set([...textPairs, ...nonTextPairs].flat());
const length = /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:px|rem)$/;

check('brand.json', () => {
  const brand = readJson('brand.json');
  assert.equal(brand.schemaVersion, 2);
  assert.equal(brand.name, 'Hachure');
  assert.match(brand.brandVersion, /^\d+\.\d+\.\d+$/);
  for (const [role, file] of [['colors', 'colors'], ['fonts', 'typography'], ['layout', 'layout'], ['logo', 'logo']]) {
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

check('Color theme roles and contrast', () => {
  const colors = readJson('tokens/colors.json');
  if (colors.status !== 'confirmed') return;
  for (const [name, value] of Object.entries(colors.values)) assert.match(value, /^#[0-9a-fA-F]{6}$/, `Invalid color value: ${name}`);
  for (const theme of ['light', 'dark']) {
    const roles = colors.themes?.[theme];
    assert.ok(roles && typeof roles === 'object', `Missing color theme: ${theme}`);
    for (const role of checkedRoles) assert.ok(Object.hasOwn(roles, role), `Unknown color token for ${theme}.${role}`);
    for (const [role, name] of Object.entries(roles)) {
      assert.ok(typeof name === 'string' && Object.hasOwn(colors.values, name), `Unknown color token for ${theme}.${role}`);
    }
    for (const [foreground, background] of textPairs) {
      const ratio = contrast(colors.values[roles[foreground]], colors.values[roles[background]]);
      assert.ok(ratio >= 4.5, `${theme} ${foreground}/${background} contrast is ${ratio.toFixed(3)}:1; requires 4.5:1 without rounding`);
      checkedContrasts.push(ratio);
    }
    for (const [foreground, background] of nonTextPairs) {
      const ratio = contrast(colors.values[roles[foreground]], colors.values[roles[background]]);
      assert.ok(ratio >= 3, `${theme} ${foreground}/${background} requires 3:1 without rounding`);
      checkedNonText.push(ratio);
    }
  }
  let previous = Infinity;
  for (const name of Object.values(colors.scales.neutral)) {
    assert.ok(Object.hasOwn(colors.values, name), `Unknown neutral token: ${name}`);
    const current = luminance(colors.values[name]);
    assert.ok(current < previous, 'Neutral scale must get strictly darker');
    previous = current;
  }
});

check('Typography and layout', () => {
  const typography = readJson('tokens/typography.json');
  const layout = readJson('tokens/layout.json');
  const families = ['body', 'heading', 'monospace'];
  for (const role of families) {
    const family = typography.values[role];
    assert.ok(typeof family === 'string' && family.trim().length > 0, `Missing font family: ${role}`);
    const fallbacks = typography.values.fallbacks[role];
    assert.ok(Array.isArray(fallbacks) && fallbacks.length && fallbacks.every(face => typeof face === 'string' && face.trim()), `Invalid fallback chain: ${role}`);
    assert.equal(new Set(fallbacks).size, fallbacks.length, `Repeated fallback: ${role}`);
    assert.ok(!fallbacks.includes(family), `Fallback chain must exclude the leading family: ${role}`);
    assert.equal(fallbacks.at(-1), role === 'monospace' ? 'monospace' : 'sans-serif');
  }
  assert.match(typography.values.letterSpacing, length);
  assert.ok(Object.hasOwn(layout.values.spacing, typography.values.paragraphSpacing), 'Paragraph spacing must use the shared scale');
  for (const name of ['display', 'page-title', 'section-title', 'body', 'label', 'code']) {
    const style = typography.values.styles[name];
    assert.ok(style && families.includes(style.family), `Unknown font family for ${name}`);
    assert.match(style.fontSize, length);
    assert.ok(Number.parseFloat(style.fontSize) > 0, `Invalid font size for ${name}`);
    assert.ok([400, 500, 700].includes(style.fontWeight), `Unpublished Hampe weight for ${name}`);
    assert.ok(Number.isFinite(style.lineHeight) && style.lineHeight > 0, `Invalid line height for ${name}`);
  }
  for (const category of ['spacing', 'radius', 'target', 'focus']) {
    assert.ok(Object.keys(layout.values[category]).length > 0, `Missing layout values for ${category}`);
    for (const value of Object.values(layout.values[category])) assert.match(value, length);
  }
});

check('Skill entry', () => {
  assert.equal(fs.existsSync(path.join(root, 'SKILL.md')), false, 'The repository root must not be a second skill entry');
  const text = fs.readFileSync(path.join(root, 'skills/hachure/SKILL.md'), 'utf8');
  assert.match(text, /^---\nname: hachure\ndescription: .+\n---/);
});

function files(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    if (['.git', 'node_modules', 'work', 'plans', 'dist', '.cache', '.astro', '.nimbus'].includes(entry.name)) return [];
    const file = path.join(directory, entry.name);
    if (file === path.join(root, 'site/skills')) return [];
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
} else {
  console.log(`Content metadata and ${links} local Markdown links checked.`);
  if (checkedContrasts.length) console.log(`${checkedContrasts.length} text color pairs meet 4.5:1; minimum ${Math.min(...checkedContrasts).toFixed(2)}:1.`);
  if (checkedNonText.length) console.log(`${checkedNonText.length} border and focus pairs meet 3:1; minimum ${Math.min(...checkedNonText).toFixed(2)}:1. Typography and layout tokens validated.`);
}
