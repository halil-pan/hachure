# Issue #4 定稿与验证

2026-12-04，Hachure 0.8.0 在本地定稿，基线为 `d3f85b4`。交互颜色、排版和布局从正式 token 生成。应用样张保留面向字体测试的字号、字重、连字、文本编辑与断点设置。[确认记录与产品例外](../../decisions/issue-4-web-foundations.md)

## 实测

- macOS Chromium 在桌面明暗、390 px 深色、320 px 浅色下加载真实字体样张，浏览器实际使用 Hampe Sans Bold 和 Hampe Mono Regular，六款网页字重均加载成功。检查了主题切换、键盘焦点、悬停、可编辑文字、家族和字重切换、滑杆端点与连字开关。
- 样张的主要操作、主题按钮、选择器、滑杆与编辑入口达到 44 CSS px 点击高度，窄屏无横向溢出。Logo 横排和留白达到现行 token 的下限，下载图标继承操作文字色。
- 根据评审反馈调整家族和字重下拉框。箭头距右侧边框约 12 CSS px，390 px 视口仍可同排。键盘选项切换及强制颜色模式下的原生箭头通过复测。
- 阻断 WOFF2 后加载提示改用警告配色，样张实际使用 PingFang SC 和系统字体，仍可输入。浏览器下载的 OFL 许可为 5,985 字节，和仓库原文逐字节一致。本轮完整发布包指向上游固定地址；字体文件使用本地完整导出验证。
- 刻线正式预览在 1200 px 浅色和 390 px 深色均加载宽幅及紧凑版插画，页面无横向溢出。字号和布局检查使用浏览器模拟尺寸，物理设备和其他浏览器待验收。

[浏览器记录](browser.json) · [桌面浅色](desktop-light.png) · [桌面深色](desktop-dark.png) · [窄屏深色](mobile-dark.png)

## 可重现检查

- `npm run build:tokens`、`npm run build:fonts` 和 `npm run build:skill` 生成交换文件、样张和 Skill 快照。Node 20、22、24 分别运行 `npm run check` 和 `npm test`，每个版本通过 20 项 Node 测试与 5 项 Python 测试。
- 正式 token 共检查 34 组文字配色和 8 组边界／焦点配色，两类最低对比度分别为 5.39:1 和 4.11:1。导出测试核对明暗语义颜色、排版组合、布局尺寸及段落间距引用，并检查待定项。
- Style Dictionary 5.8.0 分别从两个 DTCG 文件生成 CSS。检查日间和夜间主色别名、Hampe 回退链、标题字号、段落间距别名及点击区尺寸。图形化设计工具的导入待验收。[Style Dictionary DTCG 支持说明](https://styledictionary.com/info/dtcg/)
- `npm run check:fonts` 核对 12 份完整字体文件和 4 份原始许可，未执行系统级字体安装。

| 产物 | 字节 | SHA-256 |
| --- | ---: | --- |
| [规范应用样张 HTML](../../../assets/fonts/hampe/specimen-issue-4.html) | 9,027 | `aee07c8698b02211dd87716576565c256d40b11173c8b385f12adf09073ef7c5` |
| [样张页面 CSS](../../../assets/fonts/hampe/specimen-issue-4.css) | 5,547 | `67ea16ac18757909796f5f262b2b86cb93d693a3802c2d065a1bafbb08e29d3c` |
| [DTCG 浅色](../../../tokens/exports/light.tokens.json) | 16,091 | `8f790fa5dc97ec1d18ffbef5d7b0ec184d517f3857bcf7b389baafa656713fb0` |
| [DTCG 深色](../../../tokens/exports/dark.tokens.json) | 16,089 | `3258945a1052e9c3ba929b243787a51a38d7aed92b34a0d340c6da22564d9060` |
| [共用网页 CSS](../../../tokens/exports/hachure.css) | 4,016 | `04ef4b90b9b62e8aea54fe0fff0843a461d3b60306936e218fa6e62a9339c37b` |
