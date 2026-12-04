# 颜色

状态：基础海蓝主题、蓝灰中性色、次要文字与边界已确认；完整的交互状态和反馈色仍待完善。

数值只在 [tokens/colors.json](../tokens/colors.json) 维护。`values` 保存已确认色值，`themes` 将用途映射到色值名称，`pendingRoles` 保留尚未确认的角色。来源是 [Halio 的徽章配色](https://github.com/halil-pan/halio-badges/blob/main/src/core.mjs)和[预览背景](https://github.com/halil-pan/halio-badges/blob/main/web/style.css)。

## 已确认的主题角色

| 用途 | 日间主题对应的值 | 夜间主题对应的值 |
| --- | --- | --- |
| 主色、正文链接、主要操作 | `primary`，海蓝 | `accent`，浅海蓝 |
| 主色填充区域上的文字 | `onPrimaryLight`，白色 | `onPrimaryDark`，深海蓝 |
| 默认背景 | `backgroundLight`，白色 | `backgroundDark`，深色背景 |
| 默认文字与品牌文本 | `textLight`，深蓝 | `textDark`，浅蓝白 |
| 品牌浅色容器 | `subtleLight`，浅蓝 | `subtleDark`，深蓝容器 |
| 浅色容器上的文字 | `textLight` | `textDark` |

应用时通过 `themes.light` 或 `themes.dark` 读取 `primary`、`onPrimary`、`background`、`foreground`、`subtle` 和 `onSubtle`。它们指向 `values` 中的名称；主题实现不应假设同一个原始色值同时适合白天与夜间。

## 使用方式

2026-12-04 用户选择完整推荐方案，0.5.0 增加蓝灰中性色阶。`scales.neutral` 将 50–950 的阶位映射至 `values` 中的色值名；明暗主题的 `textMuted` 和 `border` 也通过 `themes` 读取。基础海蓝仍来源于 Halio，新增中性色来源于这次用户选择，分别记录来源。

- 次要说明文字使用当前主题的 `textMuted`，在默认背景与品牌浅色容器上均按普通文字 4.5:1 检查。
- 需要用边界识别的控件使用 `border`，对上述两类背景均按 3:1 检查；交互焦点与状态仍需另行设计和验收。
- 色阶是一组素材值，不意味着任意两档都能作为可读文字组合。对确定的文字和背景逐对验证。

- 主要按钮和需要强调的短区域使用 `primary` 填充，文字使用同一主题的 `onPrimary`。
- 普通正文使用 `foreground` 配 `background`；品牌浅色容器使用 `onSubtle` 配 `subtle`。
- 正文链接可使用当前主题的 `primary`，同时提供下划线或其他明确的链接提示。
- 海蓝用于主要操作和关键强调。长文、大面积阅读区以背景和文字角色为主，避免整页堆满主色。
- 夜间主题沿用浅海蓝主色和深色按钮文字。不要把日间白色按钮文字直接搬到夜间浅蓝填充上，也不要对整套颜色机械反相。
- 这次决定只涉及配色。Halio 的徽章圆角不是已确认的通用组件圆角；字体和 Logo 也继续按各自状态处理。

## 对比度与验收

以 [WCAG 2.2 文本对比度说明](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)为依据：普通文字至少 4.5:1，大字号文字至少 3:1。规范内的基础文字组合统一按 4.5:1 检查，不以四舍五入后的显示值代替判定。

`npm run check` 根据实际 token 计算明暗主题下的正文／背景、容器文字／容器、按钮文字／主色、正文链接／背景以及说明文字在两类背景上的组合，并检查控件边界对背景的 3:1 和中性色阶的亮度顺序。换色时同时检查文字与底色，不能只换主色。实际页面仍需检查字号、细字重、悬停、焦点和图片内文字；token 检查不代表完整网站已经验收。

## 仍待完善

- 悬停、按下、焦点、禁用等交互状态。
- 成功、警告、错误等反馈状态；不能仅靠颜色传达结果。
- 表单、导航、按钮等真实组件的搭配示例与跨产品应用验收。

这些角色继续保存在 `pendingRoles`，使用时沿用产品现有且可用的值，或在对应设计任务中另行确认。基础主题色已确认，不等于整套组件颜色已经完成。
