import { createHash } from 'node:crypto';
import { lstatSync, mkdirSync, mkdtempSync, readFileSync, realpathSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = fileURLToPath(new URL('../../skills/hachure/', import.meta.url));
const siteSkills = fileURLToPath(new URL('../skills', import.meta.url));
const publicManifestPath = /^(?:LICENSE|references\/brand\.json|references\/(?:guidelines|tokens)\/(?:[\w-]+\/)*[\w-]+(?:\.[\w-]+)*\.(?:md|json|css))$/;

const authoredFiles = [
  'SKILL.md',
  'assets/README.template.md',
  'assets/add-feedback.example.json',
  'assets/local-products.example.json',
  'references/batch-updates.md',
  'references/products.json',
  'scripts/brand-sync.mjs',
];

function readPublicFile(root, relative) {
  const path = join(root, relative);
  const stat = lstatSync(path);
  if (!stat.isFile() || realpathSync(path) !== path) {
    throw new Error(`Expected a regular public Skill file: ${relative}`);
  }
  return { bytes: readFileSync(path), mode: stat.mode & 0o777 };
}

export function stageAgentSkill() {
  const root = realpathSync(source);
  const manifestPath = 'references/manifest.json';
  const manifestFile = readPublicFile(root, manifestPath);
  const manifest = JSON.parse(manifestFile.bytes.toString('utf8'));
  const files = new Map(authoredFiles.map((relative) => [relative, readPublicFile(root, relative)]));
  files.set(manifestPath, manifestFile);
  for (const { path, sha256 } of manifest.files) {
    if (!publicManifestPath.test(path) || basename(path) === 'local-products.json') {
      throw new Error(`Unexpected path in public Skill manifest: ${path}`);
    }
    const file = readPublicFile(root, path);
    if (createHash('sha256').update(file.bytes).digest('hex') !== sha256) {
      throw new Error(`Stale Hachure Skill snapshot: ${path}. Run npm run build:skill from the repository root.`);
    }
    files.set(path, file);
  }

  mkdirSync(siteSkills, { recursive: true });
  if (lstatSync(siteSkills).isSymbolicLink()) {
    throw new Error('Nimbus Skill staging expects a regular site/skills directory.');
  }
  const staging = mkdtempSync(join(siteSkills, '.hachure-'));
  const destination = join(siteSkills, 'hachure');
  try {
    for (const [relative, { bytes, mode }] of files) {
      const file = join(staging, relative);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, bytes, { mode });
    }
    rmSync(destination, { recursive: true, force: true });
    renameSync(staging, destination);
  } finally {
    rmSync(staging, { recursive: true, force: true });
  }
}
