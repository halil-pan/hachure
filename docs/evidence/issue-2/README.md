# Issue #2 本地证据

历史记录：本目录保留 0.4.0 证据，当前预览已升级；原 HTML 见[visual-direction-0.4.0.html](visual-direction-0.4.0.html)，可核对当时的大小和 SHA-256。

对应 [Issue #2](https://github.com/halil-pan/hachure/issues/2)。记录日期为 2026-12-04，规范版本为 **0.4.0**。当前成果和证据均在本地工作区，尚未提交或推送。

## 产物

[字体比较页](../../previews/visual-direction.html)为单文件 HTML，337,136 字节，SHA-256 为 `85e9b894a6b6d0076dac7b5db9f907ce5feecae07a0b0a8438630d9dd05e4bbd`。六款官方字体子集、原始许可和颜色值内嵌其中；它不是完整字体包、安装包或已经发布的网站。

完整 Hampe ZIP 本轮未下载或安装，发布元数据只作为上游资料，不作为本轮完整包体与安装验收证据。

## 浏览器与截图

本机 macOS Chromium，用户代理报告 Chrome 158。桌面视口 1280 × 1000，手机尺寸模拟 390 × 844；手机尺寸截图不代表物理设备验收。截图仅记录可见视口。

- [桌面日间截图](desktop-light.png)
- [桌面夜间截图](desktop-dark.png)
- [手机尺寸夜间截图](mobile-dark.png)
- [浏览器证据 JSON](browser-evidence.json)：采集时间、用户代理、视口、实际字体、截图尺寸、大小和 SHA-256。

浏览器实际渲染记录显示标题使用 `HampeSans-Bold`、正文使用 `HampeSans-Regular`、代码使用 `HampeMono-Regular`，均为自定义字体。此前比较页检查还覆盖三种字重、连字、字号、明暗切换、键盘操作与离线载入，详情见[决定与验证记录](../../decisions/issue-2-direction.md)。

## 命令结果

- `npm run check`：[完整输出](check.log)。检查规范元数据、本地链接、Skill 快照、8 组文字配色与预览来源。
- `npm test`：[完整输出](tests.log)。19 项测试，失败数为 0。

## 未完成与下一步

没有手机／平板实机、Windows、Linux 或正式产品迁移验收。字体回退顺序、中性色与其余视觉选择继续待完善，Issue #2 保持开放。下一步从[字体规范](../../../guidelines/typography.md)的待定项与[决定记录](../../decisions/issue-2-direction.md)继续。
