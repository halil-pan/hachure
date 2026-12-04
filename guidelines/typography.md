# 字体与排版

标题和正文采用 Hampe Sans，代码采用 Hampe Mono。[字体 token](../tokens/typography.json)保存家族、回退链和 0.8.0 确认的排版数值。

## 已确认的角色

2026-12-04 用户选择 A 方案，规范版本升至 **0.4.0**：

- 标题读取 `values.heading`：**Hampe Sans**。
- 正文读取 `values.body`：**Hampe Sans**。
- 代码与等宽文本读取 `values.monospace`：**Hampe Mono**。

## 排版样式

| 样式 | 用途 | 字体 |
| --- | --- | --- |
| `display` | 大幅页头标题 | Hampe Sans Bold |
| `page-title` | 常规页面标题和窄屏页头 | Hampe Sans Bold |
| `section-title` | 内容区小节标题 | Hampe Sans Bold |
| `body` | 中英混排正文与长说明 | Hampe Sans Regular |
| `label` | 表单标签、按钮和短说明 | Hampe Sans Medium |
| `code` | 命令、代码块和行内等宽文本 | Hampe Mono Regular |

字号、字重和行高读取 `values.styles`。混排使用 `values.letterSpacing`，段落间距读取 `values.paragraphSpacing` 指向的布局间距档位。网页可用 `font: var(--hachure-type-body)` 应用正文样式，再用 `--hachure-type-tracking` 和 `--hachure-type-paragraph-gap` 应用字距与段落间距。使用完整字体检查中文、英文、数字、标点和代码共同排版时的可读性。[网页导出](../tokens/README.md#设计工具与网页)

## 已确认的回退顺序

先读取角色的家族名，再追加 `values.fallbacks` 中同一角色的数组，保持数组顺序；最后的通用家族不加引号，多词字体名称应加引号。

- 标题／正文：Hampe 对应家族 → `system-ui` → `-apple-system` → `BlinkMacSystemFont` → Segoe UI → PingFang SC → Microsoft YaHei → `sans-serif`。
- 代码：Hampe Mono → `ui-monospace` → SFMono-Regular → Menlo → Consolas → Liberation Mono → `monospace`。

这是字体查找顺序，不保证各平台都安装所有列出的字体。系统通用家族由浏览器与系统解析；缺字可能逐字回退。代码中文回退不保证保持 Hampe Mono 的等宽比例。本机已记录正常、强制系统回退和子集缺字的实际字体，Windows、Linux 和物理设备仍需独立验证。

## 已登记的自研字体

2026-12-04 核实的公开版本为 [Hampe v0.1.0-preview.2](https://github.com/halil-pan/hampe-font/releases/tag/v0.1.0-preview.2)，属于预发布版本，固定源码 commit 为 `6d3c3e652f5710c9914884aa6aaa56a22d14efd5`。

- 正式家族名：**Hampe Sans** 和 **Hampe Mono**。每套都有 Regular 400、Medium 500、Bold 700，提供 TTF 与完整 WOFF2。
- 发布 QA 记录每款 Sans 覆盖 33,195 个 Unicode 字符、Mono 覆盖 33,223 个。应用时以实际内容验证缺字回退。
- 完整文件来自 [Hampe-0.1.0-preview.2.zip](https://github.com/halil-pan/hampe-font/releases/download/v0.1.0-preview.2/Hampe-0.1.0-preview.2.zip)，包内为 `hampe-fonts/dist/ttf/` 与 `hampe-fonts/dist/woff2/`。文件名为 `HampeSans-` 或 `HampeMono-` 加 `Regular`、`Medium`、`Bold`；网页格式扩展名为 `.woff2`。
- 字体采用 [SIL OFL 1.1](https://github.com/halil-pan/hampe-font/blob/6d3c3e652f5710c9914884aa6aaa56a22d14efd5/OFL.txt)。分发时保留版权、OFL、[上游声明](https://github.com/halil-pan/hampe-font/blob/6d3c3e652f5710c9914884aa6aaa56a22d14efd5/UPSTREAM-NOTICES.txt)与相关许可，不套用 Hachure 仓库代码的 MIT 许可。
- 发布版没有斜体或可变字体；Windows、Linux 和常用编辑器内的体验仍待实机验收。不要把本地未发布版本的字形、字重或功能登记为该公开版事实。

来源：[发布版说明](https://github.com/halil-pan/hampe-font/blob/6d3c3e652f5710c9914884aa6aaa56a22d14efd5/README.md)与[发布 QA](https://github.com/halil-pan/hampe-font/blob/6d3c3e652f5710c9914884aa6aaa56a22d14efd5/QA.md)。固定样张可复用官方预览中的六款内嵌子集；它们仅包含原样张文字和 ASCII，不能代替完整字体用于任意中文输入。验证渲染时检查实际使用字体和缺字回退。

源码仓库的 `docs/decisions/issue-2-direction.md` 记录 A 方案的确认，`docs/previews/visual-direction.html` 保留 A / B 对照，B 仅作历史比较参考。这些材料不随 Skill 打包；Skill 从本页与字体 token 读取已确认角色。

## 完整素材接入

根目录 `assets/fonts/hampe/` 保存固定发布清单、四份原始许可、网页 CSS 和可编辑样张。源码维护者运行 `npm run fetch:fonts`（Python 3.10+ 标准库），或传入已有发布 ZIP；脚本核对发布包及逐文件 SHA-256，将原始 TTF／完整 WOFF2 准备到忽略的 `exports/`。`npm run check:fonts` 只读检查完整文件，不联网、不安装系统字体。大文件由上述固定 GitHub Release 分发，不复制到 Git 或 Skill 安装包。

网页字体声明准确的 400／500／700，回退链从正式 token 生成；样张支持同一内容的家族、字重、明暗、连字和任意文字比较。制作源码与字体导出物分别记录，字体内容未修改。独立安装的 Skill 可从本页上方的公开发布包取得字体和许可；仓库维护者的详细操作见 `assets/fonts/hampe/README.md`。

中等字重的传统 name ID 1 可显示为 Hampe Sans Medium／Hampe Mono Medium；首选家族 ID 16 仍为 Hampe Sans／Hampe Mono，样式 ID 17 为 Medium。核对桌面家族分组时同时查看这些字段，不能将 Medium 误登记成新家族。

更新共享规则不自动迁移产品；在指定产品应用时按角色取值，并验证实际字体、加载与回退。
