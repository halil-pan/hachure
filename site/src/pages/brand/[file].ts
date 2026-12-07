import type { APIRoute } from 'astro';
import officialPreview from '../../../../docs/previews/visual-direction.html?raw';
import ofl from '../../../../assets/fonts/hampe/OFL.txt?raw';
import notices from '../../../../assets/fonts/hampe/UPSTREAM-NOTICES.txt?raw';
import goeist from '../../../../assets/fonts/hampe/licenses/Goeist-OFL.txt?raw';
import wenyuan from '../../../../assets/fonts/hampe/licenses/WenYuan-LICENSE.md?raw';
import kubai from '../../../../assets/icons/kubai-line/LICENSE?raw';
import hachure from '../../../../LICENSE?raw';

const subsetCss = officialPreview.match(/<style id="hampe-font-faces">([\s\S]*?)<\/style>/)?.[1] ?? '';
const fontFaces = [...subsetCss.matchAll(/@font-face\{[^}]+\}/g)].map((match, index) => {
  const file = 'hampe-' + (index < 3 ? 'sans-' : 'mono-') + [400, 500, 700][index % 3] + '.woff2';
  const font = match[0].match(/data:font\/woff2;base64,([A-Za-z0-9+/=]+)/);
  if (!font) throw new Error('Invalid Hampe release subset');
  // Share the original Latin glyphs. Chinese text uses the approved fallback until a production subset is ready.
  const css = match[0].replace(font[0], './' + file).replace(/}$/, ';unicode-range:U+0020-007E}');
  return { file, css, bytes: Uint8Array.from(Buffer.from(font[1], 'base64')) };
});

if (fontFaces.length !== 6) throw new Error('Missing Hampe release subsets');

const assets = [
  ...fontFaces.map(({ file, bytes }) => ({ file, type: 'font/woff2', body: bytes })),
  { file: 'fonts.css', type: 'text/css; charset=utf-8', body: fontFaces.map(({ css }) => css).join('\n') },
  {
    file: 'asset-licenses.txt',
    type: 'text/plain; charset=utf-8',
    body: [
      ['Hachure · LICENSE', hachure], ['Kubai Line · LICENSE', kubai],
      ['Hampe · OFL.txt', ofl], ['Hampe · UPSTREAM-NOTICES.txt', notices],
      ['Hampe · licenses/Goeist-OFL.txt', goeist], ['Hampe · licenses/WenYuan-LICENSE.md', wenyuan],
    ].map(([file, contents]) => file + '\n\n' + contents).join('\n\n'),
  },
];

export function getStaticPaths() {
  return assets.map(({ file, type, body }) => ({ params: { file }, props: { type, body } }));
}

export const GET: APIRoute = ({ props }) =>
  new Response(props.body, { headers: { 'Content-Type': props.type } });
