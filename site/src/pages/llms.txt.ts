import { llmsRoute } from '@cloudflare/nimbus-docs/agent-endpoints';
import { sitePath, skillIndexPath } from '../lib/brand';

export const prerender = true;
export const { GET } = llmsRoute({
  body(text, { site, url }) {
    const origin = site ?? url;
    return text.trimEnd() + '\n\n## Agent Skills\n\n'
      + `- [Hachure Skill 索引](${new URL(skillIndexPath, origin)})\n`
      + `- [使用指南](${new URL(sitePath('/agent/'), origin)})\n`;
  },
});
