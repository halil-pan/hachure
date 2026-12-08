import type { APIRoute } from 'astro';
import { zipSync, strToU8 } from 'fflate';
import officialPreview from '../../../../docs/previews/visual-direction.html?raw';
import ofl from '../../../../assets/fonts/hampe/OFL.txt?raw';
import notices from '../../../../assets/fonts/hampe/UPSTREAM-NOTICES.txt?raw';
import goeist from '../../../../assets/fonts/hampe/licenses/Goeist-OFL.txt?raw';
import wenyuan from '../../../../assets/fonts/hampe/licenses/WenYuan-LICENSE.md?raw';
import layout from '../../../../tokens/layout.json?raw';
import typography from '../../../../tokens/typography.json?raw';
import logo from '../../../../tokens/logo.json?raw';
import { assetArchive, hachureLicense, kubaiLicense, visualAssets } from '../../lib/visual-assets';

const subsetCss = officialPreview.match(/<style id="hampe-font-faces">([\s\S]*?)<\/style>/)?.[1] ?? '';
const fontFaces = [...subsetCss.matchAll(/@font-face\{[^}]+\}/g)].map((match, index) => {
  const file = 'hampe-' + (index < 3 ? 'sans-' : 'mono-') + [400, 500, 700][index % 3] + '.woff2';
  const font = match[0].match(/data:font\/woff2;base64,([A-Za-z0-9+/=]+)/);
  if (!font) throw new Error('Invalid Hampe release subset');
  // Share the original Latin glyphs. Chinese text uses the approved fallback until a production subset is ready.
  const css = match[0].replace(font[0], './' + file);
  const specimenCss = css.replace(/font-family:"([^"]+)"/, 'font-family:"$1 Specimen"');
  const siteCss = css.replace(/}$/, ';unicode-range:U+0020-007E}');
  return { file, siteCss, specimenCss, bytes: Uint8Array.from(Buffer.from(font[1], 'base64')) };
});

if (fontFaces.length !== 6) throw new Error('Missing Hampe release subsets');

const fontNotices = [
  ['OFL.txt', ofl], ['UPSTREAM-NOTICES.txt', notices],
  ['licenses/Goeist-OFL.txt', goeist], ['licenses/WenYuan-LICENSE.md', wenyuan],
];
const archive = zipSync(Object.fromEntries([
  ...visualAssets.map(({ source, svg }) => [source, strToU8(svg)]),
  ['LICENSE', strToU8(hachureLicense)],
  ['assets/icons/kubai-line/LICENSE', strToU8(kubaiLicense)],
]), { mtime: new Date(1980, 0, 1) });

const assets = [
  ...fontFaces.map(({ file, bytes }) => ({ file, type: 'font/woff2', body: bytes })),
  { file: 'fonts.css', type: 'text/css; charset=utf-8', body: fontFaces.map(({ siteCss }) => siteCss).join('\n') },
  { file: 'specimen-fonts.css', type: 'text/css; charset=utf-8', body: fontFaces.map(({ specimenCss }) => specimenCss).join('\n') },
  ...Object.entries({ layout, typography, logo }).map(([name, body]) => ({ file: name + '.json', type: 'application/json', body })),
  ...visualAssets.map(({ file, svg }) => ({ file, type: 'image/svg+xml', body: svg })),
  { file: assetArchive, type: 'application/zip', body: archive },
  { file: 'hachure-license.txt', type: 'text/plain; charset=utf-8', body: hachureLicense },
  { file: 'kubai-line-license.txt', type: 'text/plain; charset=utf-8', body: kubaiLicense },
  {
    file: 'hampe-license.txt',
    type: 'text/plain; charset=utf-8',
    body: fontNotices.map(([file, contents]) => file + '\n\n' + contents).join('\n\n'),
  },
  {
    file: 'asset-licenses.txt',
    type: 'text/plain; charset=utf-8',
    body: [
      ['Hachure · LICENSE', hachureLicense], ['Kubai Line · LICENSE', kubaiLicense],
      ...fontNotices.map(([file, contents]) => ['Hampe · ' + file, contents]),
    ].map(([file, contents]) => file + '\n\n' + contents).join('\n\n'),
  },
];

export function getStaticPaths() {
  return assets.map(({ file, type, body }) => ({ params: { file }, props: { type, body } }));
}

export const GET: APIRoute = ({ props }) =>
  new Response(props.body, { headers: { 'Content-Type': props.type } });
