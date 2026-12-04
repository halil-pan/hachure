# 字体素材

状态：已接入 Hampe Sans / Hampe Mono 0.1.0-preview.2 的完整字体获取流程、来源清单、原始许可、网页 CSS 与可编辑样张。

每套字体使用独立子目录，记录正式名称、版本、覆盖字符、字重与许可。按实际产物加入桌面字体、网页字体和样张；有制作工程时，可在该字体目录中区分 `source/` 与 `exports/`。

名称、版本、字重、文件位置与使用方式见 [Hampe 素材说明](hampe/README.md)；角色与回退见[字体与排版](../../guidelines/typography.md)。已确认标题与正文使用 Hampe Sans、代码使用 Hampe Mono；系统回退链已确认，排版数值继续待完善。

Issue #2 的[比较页](../../docs/previews/visual-direction.html)仅内嵌官方固定样张子集及许可；Issue #3 的[字体样张](hampe/specimen.html)通过本地 HTTP 服务加载完整 WOFF2，可自由编辑。大字体保留在上游 Release 与本地忽略目录，不进入 Git 或 Skill；产品应用和网站发布分别验收。
