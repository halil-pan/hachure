# Issue #2：整体方向、中性色与字体回退决定

状态：**已确认，规范 0.5.0**。2026-12-04 用户最新选择“采用完整建议（推荐）”，采用蓝灰中性色、“清晰、安静，有个人辨识度”的方向与推荐系统回退链。纯灰仅为未采用的比较方案。

## 正式来源

- [视觉方向](../../guidelines/direction.md)：场景、气质、需要避免的表现及应用边界。
- [颜色 token](../../tokens/colors.json)：海蓝基础值、蓝灰 `scales.neutral`，以及 `themes.light/dark` 的 `textMuted` 和 `border`。
- [字体 token](../../tokens/typography.json)：已确认的 Hampe 分工与 `values.fallbacks` 回退数组。
- `brand.json` 的 0.5.0 决策记录保存确认来源；产品不自动迁移。

当前比较页从上述 token 读取已采用的值。原[0.4.0 提案](../proposals/archive/issue-2-foundations-0.4.0.json)保留作历史资料，[接受记录](../proposals/issue-2-foundations.json)仅指向已采用方案，不维护第二份生效色值或字体链。

## 已采用的范围

主色、背景与主要文字仍沿用已确认海蓝主题。蓝灰提供 50–950 中性色阶；说明文字使用当前主题的 `textMuted`，识别控件的边界使用 `border`。次要文字在默认背景与浅色容器上均达 4.5:1，边界均达 3:1；蓝灰两类最低分别为 5.76:1 和 4.11:1，使用未四舍五入数值判定。

标题／正文先使用 Hampe Sans，再依次尝试系统 UI 链；代码先使用 Hampe Mono，再尝试系统等宽链。完整列表只在字体 token 维护，用途和局限见[字体规范](../../guidelines/typography.md)。中文缺字可能逐字回退，不能承诺与 Hampe Mono 相同的等宽比例。

字号、字重用法、行高、间距、交互反馈色、Logo 与布局没有因本次选择自动定案，继续在相关 `pendingRoles` 和后续阶段维护。

## 预览和验收

[已采用方案比较页](../previews/foundations.html)可切换明暗与系统回退；蓝灰从正式 token 读取，纯灰仅作历史比较。六款字体仍是原样官方预览子集，不能当作完整字符覆盖或完整包安装证据。

[0.4.0 本机证据](../evidence/issue-2-foundations/README.md)和旧 HTML 已归档；[0.5.0 验收证据](../evidence/issue-2-accepted/README.md)记录本轮命令、产物、截图与实际字体。仅有 macOS Chromium 和手机尺寸模拟，未取得 Windows、Linux 或物理手机／平板验收。

```sh
npm run build:skill
npm run build:preview -- --cached
npm run check
npm test
```

`--cached` 从已有预览中读取官方字体和许可，校验 SHA-256 后复用。规范确认与本地验收不代表已提交、推送或发布。Issue #2 的六项设计准备任务以对应实际证据更新；完整字体接入从 #3 继续，排版与组件从 #4 继续。
