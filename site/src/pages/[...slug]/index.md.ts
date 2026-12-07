import { markdownRoute } from '@cloudflare/nimbus-docs/agent-endpoints';
import { colorsDataPath, sourceRoot } from '../../lib/brand';

export const prerender = true;
export const { GET, getStaticPaths } = markdownRoute({
  body(text, { params }) {
    if (params.slug !== 'guidelines/colors') return text;

    // Nimbus adds a page title before the source, which already starts with that heading.
    return text.replace(/^(# [^\r\n]+)\r?\n\r?\n\1(?=\r?\n)/m, '$1')
      .replace('](../tokens/colors.json)', `](${colorsDataPath})`)
      .replace('](layout.md)', `](${sourceRoot}/guidelines/layout.md)`);
  },
});
