#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const root = fileURLToPath(new URL('../', import.meta.url));
const output = path.join(root, 'docs/previews/visual-direction.html');
const revision = '6d3c3e652f5710c9914884aa6aaa56a22d14efd5';
const source = `https://raw.githubusercontent.com/halil-pan/hampe-font/${revision}/`;
const digest = text => createHash('sha256').update(text).digest('hex');
const json = value => JSON.stringify(value).replaceAll('<', '\\u003c');
const sources = {
  'docs/index.html': 'eb72bf37e96a2bc4921124b01e6fe218a0d4aa112da2e999f75336495577423e',
  'OFL.txt': '30c18e5b421df9fbd9b948c3e92f7793f3e5366172ee7e836be55d25e4fed067',
  'UPSTREAM-NOTICES.txt': '82d96adfe7bd1ab27332984cac9c3e92235e07c26dadc59ef525268af164c2c3',
};
const fontHashes = [
  // Original release specimen WOFF2 subsets, in Sans 400/500/700 then Mono 400/500/700 order.
  'e83598b78765a2d2c5ff2272a3c204a0c0764ea5152ddab89e5b72d88ee32345',
  'ce271fa6a3d716480a2892be5b77ad9b3ae884eaba6f29bdb22f2466390970b2',
  'd11db55361fa6e55970f74132189049d12fb18d0f9338d1d7dbc372bb4fc8897',
  'e4ab0960aa40c0cc0adaf8848ca93fa5c7fdba4138719d8559ebb798d0bc54e8',
  'a92cf3ba473e4433725b5f28b65de0081260f8f4482b8b4b0f3978d3f48fa5a4',
  '277440e875d46e06fdc32348e9ae77eaafdee5c51fc906821047f4582466e6d0',
];

function luminance(hex) {
  const channels = hex.slice(1).match(/../g).map(c => parseInt(c, 16) / 255)
    .map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}
function contrast(a, b) {
  a = luminance(a); b = luminance(b);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

async function download(name) {
  const response = await fetch(source + name, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw new Error(`Download failed: ${name} (${response.status})`);
  const text = await response.text();
  assert.equal(digest(text), sources[name], `Published source hash mismatch: ${name}`);
  return text;
}

try {
  const { values } = parseArgs({ options: { check: { type: 'boolean' }, cached: { type: 'boolean' } } });
  let faces, notices;
  if (values.check || values.cached) {
    const existing = fs.readFileSync(output, 'utf8');
    faces = existing.match(/<style id="hampe-font-faces">([\s\S]*?)<\/style>/)?.[1];
    notices = JSON.parse(existing.match(/<script id="font-notices" type="application\/json">([\s\S]*?)<\/script>/)?.[1]);
  } else {
    const [html, ofl, upstream] = await Promise.all(Object.keys(sources).map(download));
    faces = [...html.matchAll(/@font-face\{[^}]+\}/g)].map(match => match[0]).join('\n');
    notices = { ofl, upstream };
  }
  const fonts = [...faces.matchAll(/data:font\/woff2;base64,([A-Za-z0-9+/=]+)/g)];
  assert.equal(fonts.length, 6, 'The official specimen must contain six fonts');
  assert.deepEqual(fonts.map(match => digest(Buffer.from(match[1], 'base64'))), fontHashes, 'Embedded fonts differ from the release');
  const expectedFaces = fonts.map((match, index) => {
    const family = index < 3 ? 'Hampe Sans' : 'Hampe Mono';
    const weight = [400, 500, 700][index % 3];
    return `@font-face{font-family:"${family}";src:url("data:font/woff2;base64,${match[1]}") format("woff2");font-weight:${weight};font-style:normal;font-display:swap}`;
  }).join('\n');
  assert.equal(faces, expectedFaces, 'Font family, weight or loading metadata changed');
  assert.equal(digest(notices.ofl), sources['OFL.txt'], 'OFL notice changed');
  assert.equal(digest(notices.upstream), sources['UPSTREAM-NOTICES.txt'], 'Upstream notice changed');
  const colors = JSON.parse(fs.readFileSync(path.join(root, 'tokens/colors.json'), 'utf8'));
  const brand = JSON.parse(fs.readFileSync(path.join(root, 'brand.json'), 'utf8'));
  const typography = JSON.parse(fs.readFileSync(path.join(root, 'tokens/typography.json'), 'utf8'));
  const proposalText = fs.readFileSync(path.join(root, 'docs/proposals/issue-2-foundations.json'), 'utf8');
  const decision = JSON.parse(proposalText);
  assert.equal(decision.status, 'accepted');
  const adoptedVersion = decision.adoptedBrandVersion;
  assert.ok(brand.decisions.some(entry => entry.version === adoptedVersion), 'Adopted version must have a brand decision record');
  const archived = JSON.parse(fs.readFileSync(path.join(root, 'docs/proposals', decision.archive), 'utf8'));
  const selectedScale = Object.fromEntries(Object.entries(colors.scales.neutral).map(([tone, name]) => [tone, colors.values[name]]));
  const selectedThemes = Object.fromEntries(['light', 'dark'].map(theme => [theme, Object.fromEntries(['textMuted', 'border'].map(role => {
    const tone = Object.keys(colors.scales.neutral).find(tone => colors.scales.neutral[tone] === colors.themes[theme][role]);
    assert.ok(tone, `Missing neutral mapping: ${theme}.${role}`);
    return [role, tone];
  }))]));
  const proposal = {
    status: decision.status,
    selectedPalette: decision.selectedPalette,
    fallbacks: typography.values.fallbacks,
    palettes: {
      blueGray: { label: '蓝灰（已采用）', scale: selectedScale, themes: selectedThemes },
      gray: { ...archived.palettes.gray, label: '纯灰（未采用）' },
    },
  };
  assert.equal(decision.selectedPalette, 'blueGray');
  for (const role of ['body', 'heading', 'monospace']) {
    const stack = proposal.fallbacks[role];
    assert.ok(Array.isArray(stack) && stack.length && stack.every(face => typeof face === 'string' && face.trim()));
    assert.equal(new Set(stack).size, stack.length, `Duplicate fallback in ${role}`);
    assert.ok(!stack.includes(typography.values[role]), 'Fallback chains exclude the leading approved family');
    assert.equal(stack.at(-1), role === 'monospace' ? 'monospace' : 'sans-serif');
  }
  const pairs = [];
  for (const [name, palette] of Object.entries(proposal.palettes)) {
    let previous = Infinity;
    for (const hex of Object.values(palette.scale)) {
      assert.match(hex, /^#[0-9a-f]{6}$/i);
      const current = luminance(hex);
      assert.ok(current < previous, `${name} scale must get strictly darker`);
      previous = current;
    }
    for (const theme of ['light', 'dark']) {
      for (const role of ['textMuted', 'border']) {
        const foreground = palette.scale[palette.themes[theme][role]];
        assert.ok(foreground, `Unknown proposal tone ${name}/${theme}/${role}`);
        for (const surface of ['background', 'subtle']) {
          const background = colors.values[colors.themes[theme][surface]];
          const ratio = contrast(foreground, background);
          const minimum = role === 'textMuted' ? 4.5 : 3;
          assert.ok(ratio >= minimum, `${name}/${theme}/${role}/${surface} fails ${minimum}:1`);
          // Keep the evidence stable across Node versions and CPU architectures.
          // The threshold above always uses the original, unrounded ratio.
          pairs.push({ palette: name, theme, role, surface, foreground, background, ratio: Number(ratio.toFixed(12)), minimum });
        }
      }
    }
  }
  const substitutions = {
    '@@FONT_FACES@@': faces,
    '@@BRAND_VERSION@@': adoptedVersion,
    '@@COLOR_DATA@@': json(colors),
    '@@FONT_NOTICES@@': json(notices),
    '@@APPROVED_DATA@@': json({ colors, typography }),
    '@@PROPOSAL_DATA@@': json(proposal),
    '@@BODY_STACK@@': [typography.values.body, ...typography.values.fallbacks.body].map(face => ['system-ui', '-apple-system', 'sans-serif'].includes(face) ? face : JSON.stringify(face)).join(', '),
    '@@MONO_STACK@@': [typography.values.monospace, ...typography.values.fallbacks.monospace].map(face => ['ui-monospace', 'monospace'].includes(face) ? face : JSON.stringify(face)).join(', '),
  };
  for (const name of ['visual-direction', 'foundations']) {
    const template = fs.readFileSync(path.join(root, `docs/previews/${name}.template.html`), 'utf8');
    const rendered = template.replace(/@@[A-Z_]+@@/g, key => {
      assert.ok(Object.hasOwn(substitutions, key), `Unknown placeholder ${key}`);
      return substitutions[key];
    });
    assert.ok(Buffer.byteLength(rendered) < 512 * 1024, 'Preview exceeds the inline visual size limit');
    const file = path.join(root, `docs/previews/${name}.html`);
    if (values.check) assert.equal(fs.readFileSync(file, 'utf8'), rendered, `Preview is stale: ${name}. Run npm run build:preview.`);
    else fs.writeFileSync(file, rendered);
    console.log(`${values.check ? 'Checked' : 'Generated'} ${name}: ${Buffer.byteLength(rendered)} bytes, original fonts and licenses intact.`);
  }
  const report = JSON.stringify({ status: proposal.status, brandVersion: adoptedVersion, proposalSha256: digest(proposalText), pairs }, null, 2) + '\n';
  const reportFile = path.join(root, 'docs/evidence/issue-2-accepted/contrast.json');
  if (values.check) assert.equal(fs.readFileSync(reportFile, 'utf8'), report, 'Proposal contrast evidence is stale');
  else { fs.mkdirSync(path.dirname(reportFile), { recursive: true }); fs.writeFileSync(reportFile, report); }
  console.log(`${pairs.length} comparison pairs meet their thresholds; adopted roles and fallback chains resolve from canonical tokens.`);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
