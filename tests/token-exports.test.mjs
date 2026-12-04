import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const read = name => JSON.parse(fs.readFileSync(new URL(`../tokens/${name}.json`, import.meta.url), 'utf8'));
const kebab = role => role.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`);

test('each DTCG theme preserves approved values and excludes pending roles', () => {
  const source = read('colors');
  const type = read('typography').values;
  const layout = read('layout');
  const logo = read('logo').values;
  for (const theme of ['light', 'dark']) {
    const exported = read(`exports/${theme}.tokens`);
    assert.equal(Object.keys(exported.color.role).length, Object.keys(source.themes[theme]).length);
    for (const [role, name] of Object.entries(source.themes[theme])) {
      const token = exported.color.role[kebab(role)];
      const alias = /^\{color\.palette\.([^}]+)\}$/.exec(token.$value)?.[1];
      const { $type, $value } = exported.color.palette[alias];
      assert.equal($type, 'color');
      assert.equal($value.colorSpace, 'srgb');
      const hex = $value.components.map(channel => Math.round(channel * 255).toString(16).padStart(2, '0')).join('');
      assert.equal(`#${hex.toUpperCase()}`, source.values[name].toUpperCase());
    }
    for (const role of source.pendingRoles) assert.equal(exported.color.role[kebab(role)], undefined);
    assert.deepEqual(exported.font.body, { $type: 'fontFamily', $value: [type.body, ...type.fallbacks.body] });
    assert.deepEqual(exported.logo['lockup-min-width-px'], { $type: 'dimension', $value: { value: logo.lockupMinWidthPx, unit: 'px' } });
    for (const [name, style] of Object.entries(type.styles)) {
      const token = exported.type[name];
      assert.equal(token.$type, 'typography');
      assert.equal(token.$value.fontFamily, `{font.${style.family}}`);
      assert.equal(token.$value.fontSize.value + token.$value.fontSize.unit, style.fontSize);
      assert.equal(token.$value.fontWeight, style.fontWeight);
      assert.equal(token.$value.lineHeight, style.lineHeight);
      assert.equal(token.$value.letterSpacing, '{type.tracking}');
    }
    const spacing = exported.layout.spacing[type.paragraphSpacing].$value;
    assert.equal(spacing.value + spacing.unit, layout.values.spacing[type.paragraphSpacing]);
    assert.deepEqual(exported.type['paragraph-gap'], { $type: 'dimension', $value: `{layout.spacing.${type.paragraphSpacing}}` });
    for (const role of layout.pendingRoles) assert.equal(exported.layout[role], undefined);
  }
});
