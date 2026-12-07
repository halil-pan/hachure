import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import nimbus, { defineConfig as defineNimbusConfig } from '@cloudflare/nimbus-docs';
import { tableScroll } from '@cloudflare/nimbus-docs/markdown';
import { stageAgentSkill } from './scripts/stage-agent-skill.mjs';
import { scopeProjectDiscovery } from './scripts/project-discovery.mjs';

const repository = 'https://github.com/halil-pan/hachure';
const colorsSource = repository + '/blob/main/guidelines/colors.md';
const base = (process.env.HACHURE_SITE_BASE ?? '').replace(/\/+$/, '');

const sourceLinks = {
  name: 'hachure:source-links',
  element: {
    filter: ['a'],
    visit(node) {
      const href = node.properties?.href;
      if (typeof href !== 'string' || !/^(?:\.\.?\/|[\w-]+\.md(?:#|$))/.test(href)) return;
      return { ...node, properties: { ...node.properties, href: new URL(href, colorsSource).href } };
    },
  },
};

export default defineConfig({
  output: 'static',
  base: base || '/',
  trailingSlash: 'ignore',
  redirects: { '/guidelines/': base + '/guidelines/colors/' },
  vite: {
    server: { fs: { allow: [fileURLToPath(new URL('../', import.meta.url))] } },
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
      sidebar: { items: [{ label: '视觉规范', items: ['guidelines/colors'] }] },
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
