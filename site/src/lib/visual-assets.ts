import hampe from '../../../assets/fonts/hampe/manifest.json';
import hachureLicense from '../../../LICENSE?raw';
import kubaiLicense from '../../../assets/icons/kubai-line/LICENSE?raw';
import { brandVersion, sitePath } from './brand';

export { hampe, hachureLicense, kubaiLicense };
export const assetArchive = `hachure-assets-${brandVersion}.zip`;
export const assetPath = (file: string) => sitePath('/brand/' + file);

const svgFiles = import.meta.glob<string>([
  '../../../assets/logos/cutlines/*.svg',
  '../../../assets/illustrations/workbench/*.svg',
  '../../../assets/icons/kubai-line/*.svg',
], { query: '?raw', import: 'default', eager: true });

export const visualAssets = Object.entries(svgFiles).sort(([a], [b]) => a.localeCompare(b, 'en')).map(([path, svg]) => {
  const source = path.replace(/^\.\.\/\.\.\/\.\.\//, '');
  const [, group, , file] = source.split('/');
  return { source, group, file, svg, url: assetPath(file) };
});
