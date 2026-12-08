# Hachure 独立网站

首版已发布到 [GitHub Pages](https://halil-pan.github.io/hachure/)。网站由 Nimbus Docs 0.20.2 和 Astro 构建，需要 Node.js 22.23.4 或更新版本。后续网站功能见 [Issue #5](https://github.com/halil-pan/hachure/issues/5)。

在仓库根目录运行以下命令。

```sh
npm --prefix site ci
npm --prefix site run build
npm --prefix site run preview -- --port 4321
```

- 首页 [127.0.0.1:4321](http://127.0.0.1:4321/)
- 颜色规范 [127.0.0.1:4321/guidelines/colors/](http://127.0.0.1:4321/guidelines/colors/)

网站构建生成 `site/dist/` 及 Nimbus 的 Agent 发现清单与归档。修改页面时也可用 `npm --prefix site run dev` 实时预览，验证 Agent 发现和下载时使用上面的构建预览。

规范正文直接从 `guidelines/colors.md` 加载。色板读 `tokens/colors.json`，主题样式复用 `tokens/exports/hachure.css`。Logo、插画和图标来自 `assets/`。首版使用原版 Hampe 固定样张中的 ASCII 字形，中文按正式回退链显示。字体文件和许可由构建生成。独立字体样张与素材下载页待补齐。

## Agent 阅读入口

Nimbus 从同一份规范正文生成 [Agent 文档索引](http://127.0.0.1:4321/llms.txt) 和[颜色规范 Markdown](http://127.0.0.1:4321/guidelines/colors/index.md)。[自动发现清单](http://127.0.0.1:4321/.well-known/ard.json)指向文档索引。颜色规范中的 [JSON](http://127.0.0.1:4321/brand/colors.json) 提供明暗语义角色和值，构建时原样读取 `tokens/colors.json`。

[Hachure Skill 使用指南](http://127.0.0.1:4321/agent/)提供下载和可复制的示例。构建时从仓库根目录的 `skills/hachure/` 读取公开文件，将生成副本放在 `site/skills/`。Nimbus 生成 [Skill 索引](http://127.0.0.1:4321/.well-known/agent-skills/index.json)与归档，并把索引加入自动发现清单。本机的产品路径映射留在原仓库。

## GitHub Pages

推送 `main` 后，部署工作流使用 GitHub Pages 返回的站点域名和子路径构建，再上传 `site/dist/`，包括 `.well-known/`。线上 Agent 可从 [文档索引](https://halil-pan.github.io/hachure/llms.txt)或[仓库站点的发现清单](https://halil-pan.github.io/hachure/.well-known/ard.json)进入 Skill 索引。
