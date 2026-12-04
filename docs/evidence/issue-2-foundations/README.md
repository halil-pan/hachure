# Issue #2：回退与中性色证据

历史记录：本目录保留 0.4.0 证据，当前预览已升级；原 HTML 见[foundations-0.4.0.html](foundations-0.4.0.html)，可核对当时的大小和 SHA-256。

记录日期：2026-12-04。规则版本仍为 **0.4.0**，本轮新增内容是待确认提案。本地未提交、未推送，没有部署或产品迁移。

- [候选提案](../../proposals/issue-2-foundations.json)
- [比较页](../../previews/foundations.html)：单文件 336,577 字节，SHA-256 `1648bc27d36f62b2d54f037779eef5252ddc0f02ef80bbe771c0e89feb405824`，包含原样官方字体子集与原始许可。
- [对比度结果](contrast.json)：16 组配对的完整颜色、背景、实际比值和阈值；由构建脚本生成，离线检查可以验证一致性。
- [浏览器证据](browser-evidence.json)：记录采集时间、用户代理、正常／系统回退两种情况下的实际字体、截图真实尺寸与 SHA-256、产物大小与校验值。
- [桌面日间](desktop-light.png)、[桌面夜间](desktop-dark.png)、[桌面系统回退](desktop-fallback.png)、[手机尺寸夜间](mobile-dark.png)。
- [维护检查输出](check.log)、[测试输出](tests.log)。

本机 macOS Chromium 用户代理报告 Chrome 158。日间截图为 1280 × 1000，夜间与回退截图实际为 1725 × 951；手机尺寸截图为 390 × 844，属于浏览器视口模拟。完整像素尺寸以 JSON 和 PNG 为准。

已检查明暗切换、强制系统回退、子集缺字的实际字体、键盘切换、离线字体加载与手机尺寸横向溢出。回退模拟通过移除 CSS 字体链首位完成，未注入真实网络故障。未取得 Windows、Linux、物理手机或平板证据。

本轮未下载、安装完整字体 ZIP；子集比较页不是完整字体包或安装包。整体方向、回退顺序与中性色尚未定案，不能据此勾选已确认的验收项。下一步入口为[提案与确认说明](../../decisions/issue-2-foundations.md)。
