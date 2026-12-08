import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { unzipSync } from 'fflate';
import { documents } from '../src/lib/documents.mjs';

const repository = new URL('../../', import.meta.url);
const dist = new URL('../dist/', import.meta.url);
const read = (file) => readFileSync(new URL(file, dist));
const readSource = (file) => readFileSync(new URL(file, repository));
const origin = new URL(process.env.HACHURE_SITE_URL ?? 'http://127.0.0.1:4321').origin;
const base = (process.env.HACHURE_SITE_BASE ?? '').replace(/\/+$/, '');
const brand = JSON.parse(readSource('brand.json'));
const htmlRoutes = ['', 'fonts/', 'assets/', 'agent/', ...Object.keys(documents).map((slug) => slug + '/')];

function checkLink(link, page) {
  const url = new URL(link.replaceAll('&amp;', '&'), origin + base + '/' + page);
  if (url.origin !== origin) return;
  const path = decodeURIComponent(url.pathname);
  assert.ok(path.startsWith(base + '/'), `${page}: URL escaped the project base: ${link}`);
  const relative = path.slice(base.length + 1);
  const file = relative.endsWith('/') || relative === '' ? relative + 'index.html' : relative;
  const content = read(file);
  if (file.endsWith('.html') && url.hash) {
    assert.ok(content.toString().includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `${page}: missing anchor ${link}`);
  }
}

for (const route of htmlRoutes) {
  const html = read(route + 'index.html').toString();
  for (const [, href] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) checkLink(href, route);
}
for (const slug of Object.keys(documents)) {
  const page = slug + '/index.md';
  const markdown = read(page).toString();
  const sourceTitle = readSource(slug + '.md').toString().split('\n')[0];
  assert.equal(markdown.split('\n').filter((line) => line === sourceTitle).length, 1, `${slug}: source title`);
  for (const [, href] of markdown.matchAll(/\]\(([^)\s]+)\)/g)) checkLink(href, page);
}
for (const token of ['colors', 'logo', 'layout', 'typography']) {
  assert.deepEqual(read(`brand/${token}.json`), readSource(`tokens/${token}.json`));
}

const archive = read(`brand/hachure-assets-${brand.brandVersion}.zip`);
const files = unzipSync(archive);
const licenses = ['LICENSE', 'assets/icons/kubai-line/LICENSE'];
const visualFolders = [
  'assets/logos/cutlines',
  'assets/illustrations/workbench',
  'assets/icons/kubai-line',
];
const artwork = visualFolders.flatMap((folder) =>
  readSource(folder + '/SHA256SUMS').toString().trim().split('\n')
    .map((line) => line.split(/\s+/)[1])
    .filter((file) => file.endsWith('.svg'))
    .map((file) => folder + '/' + file),
);
assert.deepEqual(Object.keys(files).sort(), [...licenses, ...artwork].sort());
for (const file of [...licenses, ...artwork]) assert.deepEqual(Buffer.from(files[file]), readSource(file), file);
for (const file of artwork) assert.deepEqual(read('brand/' + basename(file)), readSource(file), file);

const previewSource = readSource('docs/previews/visual-direction.html').toString();
const upstreamFonts = [...previewSource.matchAll(/data:font\/woff2;base64,([\w+/=]+)/g)];
const fontFiles = ['sans', 'mono'].flatMap((family) => [400, 500, 700].map((weight) => `hampe-${family}-${weight}.woff2`));
assert.equal(upstreamFonts.length, fontFiles.length);
const fontCss = read('brand/specimen-fonts.css').toString();
for (const [index, file] of fontFiles.entries()) {
  assert.ok(fontCss.includes(`url("./${file}")`), file + ' missing from specimen CSS');
  assert.deepEqual(read('brand/' + file), Buffer.from(upstreamFonts[index][1], 'base64'), file);
}

const { skills } = JSON.parse(read('.well-known/agent-skills/index.json'));
const skill = skills.find(({ name }) => name === 'hachure');
assert.equal(skill.url, base + '/.well-known/agent-skills/hachure.tar.gz');
const digest = createHash('sha256').update(read('.well-known/agent-skills/hachure.tar.gz')).digest('hex');
assert.equal('sha256:' + digest, skill.digest);
console.log(`Verified ${htmlRoutes.length} HTML routes, ${Object.keys(documents).length} Markdown pages, ${artwork.length} SVGs, ${fontFiles.length} fonts, and the Skill archive (base ${base || '/'}).`);
