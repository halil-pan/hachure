import { fileURLToPath } from 'node:url';
import { relative } from 'node:path';
import { defineConfig } from 'astro/config';
import nimbus, { defineConfig as defineNimbusConfig } from '@cloudflare/nimbus-docs';
import { tableScroll } from '@cloudflare/nimbus-docs/markdown';
import { stageAgentSkill } from './scripts/stage-agent-skill.mjs';
import { scopeProjectDiscovery } from './scripts/project-discovery.mjs';
import { documentLink, documents, guidelineGroups } from './src/lib/documents.mjs';

const repository = 'https://github.com/halil-pan/hachure';
const root = fileURLToPath(new URL('../', import.meta.url));
const base = (process.env.HACHURE_SITE_BASE ?? '').replace(/\/+$/, '');

const sourceLinks = ({ fileURL }) => {
  if (fileURL?.protocol !== 'file:') return;
  const source = relative(root, fileURLToPath(fileURL)).replaceAll('\\', '/');
  if (!source.endsWith('.md') || !Object.hasOwn(documents, source.slice(0, -3))) return;

  return {
    name: 'hachure:source-links',
    element: {
      filter: ['a'],
      visit(node) {
        const href = node.properties?.href;
        if (typeof href !== 'string') return;
        const target = documentLink(href, source, base);
        if (target !== href) return { ...node, properties: { ...node.properties, href: target } };
      },
    },
  };
};

export default defineConfig({
  output: 'static',
  base: base || '/',
  trailingSlash: 'ignore',
  redirects: { '/guidelines/': base + '/guidelines/overview/' },
  vite: {
    server: { fs: { allow: [root] } },
  },
  integrations: [
    {
      name: 'hachure:agent-skill',
      hooks: {
        'astro:config:setup': ({ command }) => {
          if (command === 'build' || command === 'dev') stageAgentSkill();
        },
      },
    },
    nimbus(defineNimbusConfig({
      site: process.env.HACHURE_SITE_URL ?? 'http://127.0.0.1:4321',
      title: 'Hachure',
      description: '开源项目与开发者工具的共享视觉规范。',
      locale: 'zh-CN',
      github: repository,
      search: false,
      sidebar: { items: [
        ...guidelineGroups.map(({ label, items }) => ({ label, items: items.map(([slug]) => slug) })),
        'docs/getting-started',
      ] },
    }), {
      validateMdx: false,
      markdown: { hastPlugins: [sourceLinks, tableScroll()] },
    }),
    {
      name: 'hachure:project-discovery',
      hooks: {
        'astro:build:done': ({ dir }) => {
          if (base) scopeProjectDiscovery(dir, base);
        },
      },
    },
  ],
});
