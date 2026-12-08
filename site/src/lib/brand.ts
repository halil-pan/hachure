import brand from '../../../brand.json';
import colors from '../../../tokens/colors.json';

export { brand, colors };
export const brandVersion = brand.brandVersion;
export const sitePath = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;
export const colorsPath = sitePath('/guidelines/colors/');
export const colorsDataPath = sitePath('/brand/colors.json');
export const discoveryPath = sitePath('/.well-known/ard.json');
export const skillIndexPath = sitePath('/.well-known/agent-skills/index.json');
export const repository = 'https://github.com/halil-pan/hachure';
export const sourceRoot = repository + '/blob/main';

export type Mode = keyof typeof colors.themes;
export type Role = keyof typeof colors.themes.light;

export function roleValue(mode: Mode, role: Role) {
  return colors.values[colors.themes[mode][role]];
}

export function cssVariable(role: Role) {
  return '--hachure-color-' + role.replace(/[A-Z]/g, (letter) => '-' + letter.toLowerCase());
}
