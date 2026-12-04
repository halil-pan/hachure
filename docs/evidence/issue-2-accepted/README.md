# Issue #2：0.5.0 本地验收

2026-12-04 用户最新选择完整推荐方案。已采用蓝灰中性色、推荐系统回退链和“清晰、安静，有个人辨识度”的整体方向，正式来源见[确认决定](../../decisions/issue-2-foundations.md)。本地未提交、未推送，未部署。

## 产物与来源

[当时验收的 0.5.0 比较页](https://github.com/halil-pan/hachure/blob/d3f85b46b2118bd3159b10bfe3f8c8f9fa50d1f5/docs/previews/foundations.html)为 337,662 字节，SHA-256 为 `fa43d407e89b092a22f6edc3529c6bef20fffb431fdee35ba5a07e29d6c5d052`。[当前比较页](../../previews/foundations.html)直接读取正式 token，纯灰保留作历史比较。

六款内嵌官方预览子集和原始许可的 SHA-256 继续校验。比较页不是完整字体包、安装包或已部署网站，本轮未下载或安装完整字体 ZIP。

## 实际证据

- [对比度记录](contrast.json)：两栏共 16 组比较配对；正式规范另检查 12 组文字配色与 4 组边界配色。
- [浏览器记录](browser-evidence.json)：用户代理、采集时间、实际字体、PNG 尺寸、大小与 SHA-256。
- [桌面日间](desktop-light.png)、[桌面夜间](desktop-dark.png)、[桌面系统回退](desktop-fallback.png)：1280 × 1000。
- [手机尺寸夜间](mobile-dark.png)：390 × 844，属于视口模拟，未发现横向溢出。
- [维护检查输出](check.log)、[测试输出](tests.log)。

本机 macOS Chromium 用户代理报告 Chrome 158。正常时实际字体为 Hampe Sans／Mono；主动从 CSS 链移除 Hampe 后，英文正文使用系统 SF、代码英文使用 Menlo，中文回退到苹方；子集缺字“龘𠮷”也回退到苹方。已检查明暗和回退切换。

本轮没有 Windows、Linux、物理手机或平板验收，也未注入真实网络失败；回退是通过移除 CSS 链首字体模拟。这些限制不作为已取得的设备或安装证据。

## 阶段边界

本轮覆盖 #2 的视觉方向、字体资料与角色、回退顺序、基础配色和明确决策记录。具体字号、行高、交互反馈色、Logo 与布局仍保留未决状态，不因本阶段结束而定案。下一步是 [#3 正式素材整理](https://github.com/halil-pan/hachure/issues/3)，具体排版与组件规范进入 [#4](https://github.com/halil-pan/hachure/issues/4)。
