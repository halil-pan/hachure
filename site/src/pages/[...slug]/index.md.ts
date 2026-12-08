import { markdownRoute } from '@cloudflare/nimbus-docs/agent-endpoints';
import { documentLink } from '../../lib/documents.mjs';

export const prerender = true;
export const { GET, getStaticPaths } = markdownRoute({
  body(text, { params }) {
    // Nimbus adds a page title before the source, which already starts with that heading.
    const source = params.slug + '.md';
    const base = import.meta.env.BASE_URL.replace(/\/$/, '');
    return text.replace(/^(# [^\r\n]+)\r?\n\r?\n\1(?=\r?\n)/m, '$1')
      .replace(/\]\(([^\s)]+)\)/g, (link, href) => {
        const target = documentLink(href, source, base, true);
        return target === href ? link : `](${target})`;
      });
  },
});
