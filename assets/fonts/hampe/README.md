# Hampe 字体素材

正式家族为 **Hampe Sans** 与 **Hampe Mono**，当前接入 **0.1.0-preview.2**（预发布版）。标题与正文使用 Sans，代码使用 Mono；规范版本保持 0.5.0，本次只接入已确认的素材，不增加品牌规则。

## 下载与存储

- [完整发布包](https://github.com/halil-pan/hampe-font/releases/download/v0.1.0-preview.2/Hampe-0.1.0-preview.2.zip)：99,097,057 字节，包含 TTF、完整 WOFF2、制作脚本、样张和许可。
- ZIP SHA-256：`52e2d278c0b266bf8c80da90575b97584ad11c61d36e667fb1fa7279e9926105`；[官方校验文件](https://github.com/halil-pan/hampe-font/releases/download/v0.1.0-preview.2/Hampe-0.1.0-preview.2.zip.sha256)。
- 固定制作源码：[commit 6d3c3e6](https://github.com/halil-pan/hampe-font/tree/6d3c3e652f5710c9914884aa6aaa56a22d14efd5)。原始上游字体的取得方式由其中的 `sources.lock.json` 和制作脚本维护；Hachure 不复制制作工程或原始大文件。

采用 **上游 GitHub Release 分发、仓库保存清单和小文件、本地按需取得完整字体** 的方式。12 个完整字体共 147,936,824 字节，避免把约 148 MB 的导出文件再放进 Git 历史或 Skill。发布包和固定源码分别是导出物、制作来源，不能用 GitHub 源码 ZIP 代替完整字体发布包。

[manifest.json](manifest.json)记录包与每个文件的路径、大小、SHA-256、家族、字重、字符数量和修改情况。完整字体字节与上游一致，没有重命名、再子集化或修改；`web.css` 与样张为 Hachure 的接入文件。大文件都在 Git 忽略目录，普通内容检查和 CI 不联网下载。

## 准备本地文件

需要 **Python 3.10+**；使用标准库，不需要 pip。以下命令在 Hachure 仓库根目录执行：

```sh
npm run fetch:fonts
npm run check:fonts
```

也可以用已下载的原始包，完全离线接入：

```sh
npm run fetch:fonts -- --archive /absolute/path/Hampe-0.1.0-preview.2.zip
```

脚本先核对完整包、四份许可和每个选定字体，再一次性生成本目录的 `exports/ttf/` 与 `exports/woff2/`。ZIP 缓存在仓库 `work/hampe/`；`exports/`、缓存和制作源都不进入 Skill。重复执行不会重写正确文件；已有导出损坏或包含其他文件时会报错，先自行移走该目录再重试。`check:fonts` 完全只读，不下载，也不安装系统字体。

## 桌面与网页使用

| 家族 | 文件名前缀 | 字重 | 每款 Unicode 覆盖数 |
| --- | --- | --- | ---: |
| Hampe Sans | `HampeSans-` | Regular 400 / Medium 500 / Bold 700 | 33,195 |
| Hampe Mono | `HampeMono-` | Regular 400 / Medium 500 / Bold 700 | 33,223 |

TTF 位于 `exports/ttf/`；macOS 可用字体册打开，确认家族与字重后按需安装。系统安装由使用者执行，本接入脚本只准备文件。中等字重的传统家族名可能显示为 `Hampe Sans Medium`／`Hampe Mono Medium`，首选家族 name ID 16 为 Hampe Sans／Hampe Mono，首选样式 ID 17 为 Medium；不是第四个字体家族。

网页同时复制本目录生成的 `web.css`、`exports/woff2/` 和全部四份许可，保持相对路径：

```html
<link rel="stylesheet" href="/fonts/hampe/web.css">
<style>
  body { font-family: var(--hachure-font-body); }
  h1, h2 { font-family: var(--hachure-font-heading); }
  pre, code { font-family: var(--hachure-font-monospace); }
</style>
```

CSS 声明六款 normal 字体及准确字重，使用 `font-display: swap`，回退链从正式字体 token 生成。约 40 MB 的完整网页字体适合本地素材验收；生产网站的分块和按需加载在 #5 处理。没有斜体或可变字体，不把合成斜体当作真实字形。覆盖数量不等于所有文字或语言覆盖，缺字和 Emoji 可能逐字回退。

## 完整字体样张

准备字体后，启动本地 HTTP 服务：

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

打开 `http://127.0.0.1:8765/assets/fonts/hampe/specimen.html`，可编辑任意文字、切换 Sans／Mono、400／500／700、字号、明暗与连字。[样张源码](specimen.template.html)与[生成结果](specimen.html)随仓库维护。颜色与回退链由 `npm run build:fonts` 从正式 token 读取；样张的字号、行高和圆角不作为品牌规则。

此页与 #2 的固定小子集比较页分开；字体未准备好时会明确提示，不把系统回退当作加载成功。独立网站和正式素材站仍按 #5 推进。

## 许可与一起提供的文件

字体为 **SIL OFL 1.1**，不适用 Hachure 脚本的 MIT。再次分发字体时完整保留以下原始文件、版权及上游保留名称条款；不要只发单个字体文件：

- [OFL.txt](OFL.txt)
- [UPSTREAM-NOTICES.txt](UPSTREAM-NOTICES.txt)
- [licenses/Goeist-OFL.txt](licenses/Goeist-OFL.txt)
- [licenses/WenYuan-LICENSE.md](licenses/WenYuan-LICENSE.md)

使用上游完整发布包下载时，这些文件已经包含在内。后续若制作子集或改字，另行记录修改与许可处理，本次没有修改字体。
