# Hachure 独立网站

公开站点位于 [GitHub Pages](https://halil-pan.github.io/hachure/)。网站由 Nimbus Docs 0.20.2 和 Astro 构建，需要 Node.js 22.23.4 或更新版本。开发进展见 [Issue #5](https://github.com/halil-pan/hachure/issues/5)。

在仓库根目录运行以下命令。

```sh
npm --prefix site ci
npm --prefix site run build
npm --prefix site run preview -- --port 4321
```

- [首页](http://127.0.0.1:4321/)
- [规范概览](http://127.0.0.1:4321/guidelines/overview/)与[颜色规范](http://127.0.0.1:4321/guidelines/colors/)
- [字体样张](http://127.0.0.1:4321/fonts/)
- [素材下载](http://127.0.0.1:4321/assets/)
- [使用说明](http://127.0.0.1:4321/docs/getting-started/)与 [Skill 安装](http://127.0.0.1:4321/agent/)

网站构建生成 `site/dist/` 及 Nimbus 的 Agent 发现清单与归档。构建后检查页面链接、目录锚点、导出文件及归档内容。修改页面时也可用 `npm --prefix site run dev` 实时预览，验证 Agent 发现和下载时使用上面的构建预览。

规范正文直接从 `guidelines/` 和 `docs/getting-started.md` 加载，已发布的规范链接在站内跳转。色板读 `tokens/colors.json`，主题样式复用 `tokens/exports/hachure.css`。素材页直接读取 `assets/` 的正式 SVG，支持单件下载和附带原始许可的 ZIP。

字体样张使用 Hampe 固定发布版中的六款 WOFF2 子集，覆盖样张字符和 ASCII，缺字按正式回退链显示。完整字体链接取自 `assets/fonts/hampe/manifest.json`，由上游发布包提供。

## Agent 阅读入口

Nimbus 从同一份规范正文生成 [Agent 文档索引](http://127.0.0.1:4321/llms.txt)和各页 Markdown，例如[规范概览](http://127.0.0.1:4321/guidelines/overview/index.md)。[自动发现清单](http://127.0.0.1:4321/.well-known/ard.json)指向文档索引。[颜色 JSON](http://127.0.0.1:4321/brand/colors.json) 提供明暗语义角色和值，构建时原样读取 `tokens/colors.json`。

[Hachure Skill 使用指南](http://127.0.0.1:4321/agent/)提供下载和可复制的示例。构建时从仓库根目录的 `skills/hachure/` 读取公开文件，将生成副本放在 `site/skills/`。Nimbus 生成 [Skill 索引](http://127.0.0.1:4321/.well-known/agent-skills/index.json)与归档，并把索引加入自动发现清单。本机的产品路径映射留在原仓库。

## GitHub Pages

推送 `main` 后，部署工作流使用 GitHub Pages 返回的站点域名和子路径构建，再上传 `site/dist/`，包括 `.well-known/`。线上 Agent 可从 [文档索引](https://halil-pan.github.io/hachure/llms.txt)或[仓库站点的发现清单](https://halil-pan.github.io/hachure/.well-known/ard.json)进入 Skill 索引。

带 `/hachure/` 子路径的本地预览、发布验收和回退步骤见[发布说明](../docs/releasing.md)。
