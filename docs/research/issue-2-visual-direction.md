# Issue #2：视觉方向与字体资料

核实日期：2026-12-04。对应 [Issue #2](https://github.com/halil-pan/hachure/issues/2)。本文保留字体事实和原始候选方案。调研之后用户已选择 A：标题与正文使用 Hampe Sans，代码使用 Hampe Mono；已写入 0.4.0 的正式字体 token。后续 0.5.0 已确认整体方向、蓝灰中性色与回退链；本文保留原始调研过程，排版数值仍待定，决定见[确认记录](../decisions/issue-2-direction.md)。

## 当前可确定的边界

Hachure 已确认采用 Halio 海蓝明暗基础主题与 A 方案字体家族分工。字体回退、排版数值、Logo、布局及状态色仍按各自状态维护。正文颜色、背景和主色应从 `tokens/colors.json` 读取，不因为参考案例使用其他品牌色而替换已确认主题。

以下场景与气质是针对本仓库用途提出的候选描述，等待用户审阅：

| 项目 | 候选描述 |
| --- | --- |
| 主要场景 | 产品 README、使用文档、开发者工具网站，以及未来 Hachure 规范与素材网站 |
| 气质 | 清楚、克制、有个人辨识度；用海蓝与自研字体形成识别，用排版保证阅读 |
| 视觉重点 | 海蓝用于品牌入口、链接和主要操作；正文以明暗主题的文字色为主 |
| 需要避免 | 满页蓝字、过多装饰抢占正文、仅凭颜色表达状态，以及把缺字回退当作自研字体效果 |

## 已发布的 Hampe 字体

在线核实 [hampe-font Releases](https://github.com/halil-pan/hampe-font/releases) 后，当前公开发布版本为 **v0.1.0-preview.2**，2026-11-28 发布，标记为 **Pre-release**。以下资料固定到这个 tag，避免与后续本地开发版混淆。[发布说明](https://github.com/halil-pan/hampe-font/releases/tag/v0.1.0-preview.2)

| 项目 | Hampe Sans | Hampe Mono |
| --- | --- | --- |
| 正式家族名 | `Hampe Sans` | `Hampe Mono` |
| 字重 | Regular 400 / Medium 500 / Bold 700 | Regular 400 / Medium 500 / Bold 700 |
| 发布格式 | TTF、完整 WOFF2 | TTF、完整 WOFF2 |
| 每款 Unicode 覆盖数 | 33,195 | 33,223 |
| 文字来源 | Goeist Sans 0.1.0 + 文渊圆体 SC 1.110 | Goeist Mono 0.1.0 + 文渊圆体 SC 1.110，经等宽适配 |
| 上游项目定位 | 网页正文、界面与 Markdown 阅读 | 代码、终端与 Markdown 代码块 |

家族名、用途与字重见[发布版 README](https://github.com/halil-pan/hampe-font/blob/v0.1.0-preview.2/README.md)；覆盖数、字宽和连字验证见[发布版 QA](https://github.com/halil-pan/hampe-font/blob/v0.1.0-preview.2/QA.md)。这些是字体发布事实；Hachure 的角色采用另有用户选择记录。

### 文件与取得方式

- [完整发布包：Hampe-0.1.0-preview.2.zip](https://github.com/halil-pan/hampe-font/releases/download/v0.1.0-preview.2/Hampe-0.1.0-preview.2.zip)，GitHub Release 记录大小为 99,097,057 字节。
- [发布包校验文件](https://github.com/halil-pan/hampe-font/releases/download/v0.1.0-preview.2/Hampe-0.1.0-preview.2.zip.sha256)。Release API 记录 SHA-256：`52e2d278c0b266bf8c80da90575b97584ad11c61d36e667fb1fa7279e9926105`。
- ZIP 内完整网页字体路径：`hampe-fonts/dist/woff2/HampeSans-{Regular,Medium,Bold}.woff2` 和 `hampe-fonts/dist/woff2/HampeMono-{Regular,Medium,Bold}.woff2`；安装字体位于同级 `dist/ttf/`。花括号表示三份独立文件，不能原样作为 URL。包内目录前缀由[发布版打包脚本](https://github.com/halil-pan/hampe-font/blob/v0.1.0-preview.2/scripts/package_release.py)确定。
- 发布包的 `web.css` 引用 `dist/woff2/`，接入时保留相对路径。当前没有单独的 Release WOFF2 下载资产；不要把 GitHub 源码 ZIP 当作包含完整字体的发布包。[发布版网页接入说明](https://github.com/halil-pan/hampe-font/blob/v0.1.0-preview.2/README.md)

### 本轮固定来源与校验

2026-12-04 通过 [GitHub tag API](https://api.github.com/repos/halil-pan/hampe-font/git/ref/tags/v0.1.0-preview.2) 核实，`v0.1.0-preview.2` 直接指向 commit `6d3c3e652f5710c9914884aa6aaa56a22d14efd5`。下表使用该不可变 commit 下载，并对实际响应字节计算 SHA-256；与字体发布包的整体校验分别记录。

| 源文件与固定下载地址 | 字节数 | SHA-256 |
| --- | ---: | --- |
| [docs/index.html](https://raw.githubusercontent.com/halil-pan/hampe-font/6d3c3e652f5710c9914884aa6aaa56a22d14efd5/docs/index.html) | 322,354 | `eb72bf37e96a2bc4921124b01e6fe218a0d4aa112da2e999f75336495577423e` |
| [OFL.txt](https://raw.githubusercontent.com/halil-pan/hampe-font/6d3c3e652f5710c9914884aa6aaa56a22d14efd5/OFL.txt) | 5,985 | `30c18e5b421df9fbd9b948c3e92f7793f3e5366172ee7e836be55d25e4fed067` |
| [UPSTREAM-NOTICES.txt](https://raw.githubusercontent.com/halil-pan/hampe-font/6d3c3e652f5710c9914884aa6aaa56a22d14efd5/UPSTREAM-NOTICES.txt) | 1,680 | `82d96adfe7bd1ab27332984cac9c3e92235e07c26dadc59ef525268af164c2c3` |

### 完整字体与预览子集

[在线样张](https://halil-pan.github.io/hampe-font/)使用样张专用内嵌子集；[发布版生成脚本](https://github.com/halil-pan/hampe-font/blob/v0.1.0-preview.2/scripts/make_specimen.py)从模板文字、固定样例和可打印 ASCII 汇总所需字符，再保留字体中的对应字符与布局功能。因此它包含样张需要的中文，但不保证任意新增中文都存在。

本轮若只比较固定文本，可直接复用[发布 tag 的官方预览 HTML](https://raw.githubusercontent.com/halil-pan/hampe-font/v0.1.0-preview.2/docs/index.html)内已有的六个 WOFF2 子集；该文件为 322,354 字节，字体使用内嵌 `data:` URL，没有独立发布的预览 WOFF2 URL。原样提取后的字节大小如下，不做二次子集化或重命名：

| 字重 | Sans 子集 | Mono 子集 |
| --- | --- | --- |
| 400 | 39,284 字节 | 37,548 字节 |
| 500 | 40,744 字节 | 38,560 字节 |
| 700 | 40,964 字节 | 38,588 字节 |

适用的原样正文包括“清晰表达，轻松阅读。 Clear type. Focused work.”、“0123456789 · ¥1,280.50 · 99.8%”、“记录一点灵感”、“用 Markdown 写下想法，搭配 inline code。”及“把注意力留给内容。”。固定代码如下：

```js
const name = "你好，Hampe";
const ready = name.length === 8;
// != === -> <= >= 0O 1lI
```

启用任意文本输入前，应改用发布包中的完整 WOFF2，或明确提示编辑范围内的缺字回退。正式网站的分块和按需加载属于后续网站实现工作。[发布版 README](https://github.com/halil-pan/hampe-font/blob/v0.1.0-preview.2/README.md)

### 许可与已知限制

- 发布字体与构建脚本采用 **SIL Open Font License 1.1**。接入或分发时保留原始版权、OFL 与上游声明；保留字体名称约束以原许可正文为准。素材下载包同时提供 `OFL.txt`、`UPSTREAM-NOTICES.txt` 及相关 `licenses/` 文件。[OFL 正文](https://github.com/halil-pan/hampe-font/blob/v0.1.0-preview.2/OFL.txt)、[上游声明](https://github.com/halil-pan/hampe-font/blob/v0.1.0-preview.2/UPSTREAM-NOTICES.txt)
- 该版本许可没有将 Hampe、Hampe Sans 或 Hampe Mono 声明为保留字体名称，但保留了 WenYuan 系列与 Source 等上游保留名称。修改字体时仍须按许可第 3 条处理这些名称；本轮直接使用官方既有子集，无需再次修改字体。[发布版 OFL](https://github.com/halil-pan/hampe-font/blob/v0.1.0-preview.2/OFL.txt)
- 公开版没有斜体、可变字体或专用竖排版本。避免浏览器合成斜体；需要强调时先比较字重方案。[发布版 README](https://github.com/halil-pan/hampe-font/blob/v0.1.0-preview.2/README.md)
- 发布记录包含 macOS CoreText、浏览器字体加载与三个 Mono 字重各 69 种连字的验证；Windows、Linux，以及常用编辑器内的光标、选区和换行仍待实机验收。这些上游记录不能代替 Hachure 本轮浏览器检查。[发布说明](https://github.com/halil-pan/hampe-font/releases/tag/v0.1.0-preview.2)、[QA](https://github.com/halil-pan/hampe-font/blob/v0.1.0-preview.2/QA.md)
- Unicode 数量不代表全字符覆盖。缺字、Emoji 和部分语言仍可能回退；应检查浏览器实际字体，不能仅检查 CSS 的 `font-family`。[发布版 README](https://github.com/halil-pan/hampe-font/blob/v0.1.0-preview.2/README.md)

## 候选参考：借鉴规则组织与阅读方式

以下为调研建议，均未确认采用；不复制对方的品牌字体、配色或具体 token 数值。

| 官方参考 | 可借鉴之处 | Hachure 当前差距 |
| --- | --- | --- |
| [GitHub Primer：Typography](https://primer.style/product/getting-started/foundations/typography/) | 用字体层级支持清楚阅读；排版属性形成组合 token；语义标题层级与视觉样式分别处理。 | 目前尚未确定正文、标题、代码角色，也没有可执行的字号与行高组合。先用同一段中文、英文、数字、标点比较，再定角色。 |
| [IBM Carbon：Typography](https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview) | 区分产品界面与展示页面的排版强度；正文保持易读，主色服务链接和主要操作。 | 目前缺少“文档阅读”和“品牌首页”两种场景的边界。可用同套字体做克制正文与较强标题的比较，不必再引入第二套视觉风格。 |

具体应用建议：先比较两套字体角色，不同时扩展 Logo、插画和动效。大面积背景、留白和圆角只作为样张表现，保持未确认，不写入布局 token。

## 原始字体角色比较（已选择 A）

| 角色 | A：统一使用 Hampe | B：标题保留 Hampe，正文优先系统字体 |
| --- | --- | --- |
| 标题 | Hampe Sans 500 / 700 | Hampe Sans 500 / 700 |
| 正文与界面 | Hampe Sans 400 / 500 | 系统无衬线字体 |
| 代码、终端示例 | Hampe Mono 400 / 500；重点可比较 700 | Hampe Mono 400 / 500；重点可比较 700 |
| 主要权衡 | 自研字体辨识度统一，需要处理完整中文字体体积与加载。 | 正文使用环境熟悉的字形，但不同设备正文外观会有差异。 |

字体家族分工已采用 A；以上字重仍是样张选择，尚未成为规范。建议的候选回退顺序如下：

```css
/* 候选回退顺序，尚未进入 typography token。 */
/* Sans：Hampe Sans → system-ui → -apple-system → BlinkMacSystemFont
   → Segoe UI → PingFang SC → Microsoft YaHei → sans-serif */
/* Mono：Hampe Mono → ui-monospace → SFMono-Regular → Consolas
   → Liberation Mono → monospace */
```

样张至少包括同一段中英混排、拼音与数字、全半角标点、正文段落、标题和代码运算符；分别比较明暗背景和 400/500/700。代码样张应在 `lang="zh-CN"` 下比较连字开关，并核对后续字符位置。判断依据是实际渲染、阅读舒适度与字体加载，不是字体名称相近。

## 后续确认记录

1. 0.5.0 已确认使用场景、气质与避免项。
2. A 字体角色与推荐系统回退顺序已确认。
3. 海蓝基础主题、蓝灰中性色、次要文字与边界已确认；交互反馈色留待后续规范实施。

0.5.0 已将 #2 的设计准备选择写入 `brand.json`、正式规范与 token，并保留未决的排版、交互与素材项。正式素材整理、完整排版规范、网站与发布仍按后续阶段推进。
