# Issue #4 网页视觉规范定稿

2026-12-04，用户确认调整下拉箭头留白后的 Hampe 样张，并要求定稿。Hachure 规范升至 0.8.0。

- 采用已评审的[交互与反馈颜色](../../guidelines/colors.md)、[排版样式](../../guidelines/typography.md)和[布局与控件尺寸](../../guidelines/layout.md)。
- [Logo](../../guidelines/logo.md)、[图标与插画](../../guidelines/imagery.md)提供明暗背景、留白、缩放和裁切示例。
- 正式数值由 `tokens/` 维护，生成两份独立的 DTCG 2025.10 主题文件、网页 CSS 和 Skill 快照。[数值和导出说明](../../tokens/README.md)

## 样张的产品例外

[Hampe 规范应用样张](../../assets/fonts/hampe/specimen-issue-4.html)依据共享规则呈现页面标题、控件、焦点、用色和 Logo。可编辑样张的字号、字重、预览行高和连字用于字体测试，仍由工具控制。页面依据标题和工具的折行情况确定宽度与断点。完整字体下载沿用已校验的上游发布包。

在仓库根目录运行 `python3 -m http.server 8764 --bind 127.0.0.1`，可打开[本地规范应用样张](http://127.0.0.1:8764/assets/fonts/hampe/specimen-issue-4.html)。首次准备完整字体时运行 `npm run fetch:fonts`。[实测记录与截图](../evidence/issue-4/README.md)
