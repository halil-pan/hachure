export const guidelineGroups = [
  {
    label: '视觉规范',
    items: [
      ['guidelines/overview', '规范概览'],
      ['guidelines/direction', '视觉方向', 'direction'],
      ['guidelines/colors', '颜色', 'colors', '查看 Halio 海蓝的明暗色板，复制 HEX 和 CSS 变量。'],
      ['guidelines/typography', '字体与排版', 'fonts'],
      ['guidelines/layout', '布局与控件', 'layout'],
      ['guidelines/logo', 'Logo', 'logo'],
      ['guidelines/imagery', '图标与插画', ['icons', 'illustrations']],
    ],
  },
  {
    label: '应用规范',
    items: [
      ['guidelines/applications/readme', 'README', undefined, undefined, 'en'],
      ['guidelines/applications/website', '官网', undefined, undefined, 'en'],
    ],
  },
];

export const documents = Object.fromEntries(
  [...guidelineGroups.flatMap(({ items }) => items), ['docs/getting-started', '使用说明']]
    .map(([slug, label, visual, description, lang]) => [
      slug, { label, visual: Array.isArray(visual) ? visual : visual ? [visual] : [], description, lang },
    ]),
);

const sourceRoot = 'https://github.com/halil-pan/hachure/blob/main/';
const fileRoutes = {
  'assets/README.md': '/assets/',
  'assets/fonts/hampe/README.md': '/fonts/',
  'tokens/colors.json': '/brand/colors.json',
  'tokens/typography.json': '/brand/typography.json',
  'tokens/layout.json': '/brand/layout.json',
  'tokens/logo.json': '/brand/logo.json',
};

export function documentLink(href, source, base, markdown = false) {
  if (!href || /^(?:[a-z][a-z\d+.-]*:|\/|#|\?)/i.test(href)) return href;

  const url = new URL(href, sourceRoot + source);
  if (!url.href.startsWith(sourceRoot)) return url.href;
  const path = url.pathname.slice(new URL(sourceRoot).pathname.length);
  const slug = path.replace(/\.md$/, '');
  if (path.endsWith('.md') && Object.hasOwn(documents, slug)) {
    return `${base}/${slug}/${markdown ? 'index.md' : ''}${url.search}${url.hash}`;
  }
  const route = fileRoutes[path];
  return route ? base + route + url.search + url.hash : url.href;
}
