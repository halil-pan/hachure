# 颜色

Hachure 采用 Halio 海蓝主题和蓝灰中性色。0.8.0 确认悬停、按下、焦点、禁用及反馈色。读取 [colors.json](../tokens/colors.json) 时先选 `themes.light` 或 `themes.dark`，再按语义角色到 `values` 查实际色值。[Halio 主题来源](https://github.com/halil-pan/halio-badges/blob/main/src/core.mjs)

| 场景 | 使用方式 | 应避免 |
| --- | --- | --- |
| 正文与说明 | 页面使用 `foreground / background`，次级容器用 `onSubtle / subtle`，次要文字用 `textMuted` | 日间白底直接使用夜间的浅蓝强调色做正文 |
| 主要操作 | 填充依次使用 `primary`、`primaryHover`、`primaryActive`，文字始终使用同主题的 `onPrimary` | 将日间白字带到夜间浅蓝按钮 |
| 次要按钮与链接 | 控件用 `border` 标识边界，悬停可用 `subtle`。正文链接使用主色及对应交互色，保留下划线 | 只凭颜色区分正文链接 |
| 键盘焦点 | 使用 `focusRing`，配合[布局规范](layout.md)的轮廓宽度与偏移；检查滚动和裁切条件下的完整轮廓 | 清除轮廓，或让边缘被容器遮住 |
| 禁用 | 使用原生 `disabled` 及 `disabledText / disabledFill` | 只降低透明度来表示禁用 |
| 成功、警告、错误 | 使用 `success / successFill`、`warning / warningFill` 或 `error / errorFill`，文字写明状态和后续动作 | 只用色块提示结果，或将可恢复的情况显示为阻断式错误 |

`scales.neutral` 提供蓝灰色阶。按配对验证文字和底色，页面大面积阅读区优先使用背景与正文角色。需要识别轮廓的图标沿用相邻文字色。

## 验收

共享文字组合按 4.5:1 验收。控件边界、键盘焦点和识别状态所需的非文本信息对相邻背景至少 3:1。`npm run check` 会检查上述明暗组合和色阶顺序，对比度使用计算原值判定。应用到页面后检查实际文字、悬停、按下、边界与焦点轮廓。[WCAG 2.2 文本对比度](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) · [非文本对比度](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)
