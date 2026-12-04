#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const readJson = relative => JSON.parse(fs.readFileSync(path.join(root, relative), 'utf8'));
const errors = [];
const checkedContrasts = [];
const checkedBorders = [];
const check = (name, run) => { try { run(); } catch (error) { errors.push(`${name}: ${error.message}`); } };

function luminance(hex) {
  const rgb = hex.slice(1).match(/../g).map(pair => parseInt(pair, 16) / 255)
    .map(channel => channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4);
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
}
function contrast(foreground, background) {
  const a = luminance(foreground), b = luminance(background);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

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
    for (const role of ['primary', 'onPrimary', 'background', 'foreground', 'subtle', 'onSubtle', 'textMuted', 'border']) {
      assert.ok(typeof roles[role] === 'string' && Object.hasOwn(colors.values, roles[role]), `Unknown color token for ${theme}.${role}`);
    }
    for (const [foreground, background] of [['foreground', 'background'], ['onSubtle', 'subtle'], ['onPrimary', 'primary'], ['primary', 'background'], ['textMuted', 'background'], ['textMuted', 'subtle']]) {
      const ratio = contrast(colors.values[roles[foreground]], colors.values[roles[background]]);
      assert.ok(ratio >= 4.5, `${theme} ${foreground}/${background} contrast is ${ratio.toFixed(3)}:1; requires 4.5:1 without rounding`);
      checkedContrasts.push(ratio);
    }
    for (const surface of ['background', 'subtle']) {
      const ratio = contrast(colors.values[roles.border], colors.values[roles[surface]]);
      assert.ok(ratio >= 3, `${theme} border/${surface} requires 3:1 without rounding`);
      checkedBorders.push(ratio);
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

check('Font family roles', () => {
  const typography = readJson('tokens/typography.json');
  if (typography.status !== 'confirmed') return;
  for (const role of ['body', 'heading', 'monospace']) {
    const family = typography.values[role];
    assert.ok(typeof family === 'string' && family.trim().length > 0, `Missing font family: ${role}`);
    const fallbacks = typography.values.fallbacks[role];
    assert.ok(Array.isArray(fallbacks) && fallbacks.length && fallbacks.every(face => typeof face === 'string' && face.trim()), `Invalid fallback chain: ${role}`);
    assert.equal(new Set(fallbacks).size, fallbacks.length, `Repeated fallback: ${role}`);
    assert.ok(!fallbacks.includes(family), `Fallback chain must exclude the leading family: ${role}`);
    assert.equal(fallbacks.at(-1), role === 'monospace' ? 'monospace' : 'sans-serif');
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
} else {
  console.log(`Content metadata and ${links} local Markdown links checked.`);
  if (checkedContrasts.length) console.log(`${checkedContrasts.length} text color pairs meet 4.5:1; minimum ${Math.min(...checkedContrasts).toFixed(2)}:1.`);
  if (checkedBorders.length) console.log(`${checkedBorders.length} border color pairs meet 3:1; minimum ${Math.min(...checkedBorders).toFixed(2)}:1. Font fallback chains validated.`);
}
