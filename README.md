# Hachure

<!-- hl-brand:block:halio-badges -->
<a href="https://github.com/halil-pan#gh-light-mode-only"><img alt="HL: open source" src="https://raw.githubusercontent.com/halil-pan/hachure/main/.badges/light/signature.svg#gh-light-mode-only"></a>
<a href="https://github.com/halil-pan#gh-dark-mode-only"><img alt="HL: open source" src="https://raw.githubusercontent.com/halil-pan/hachure/main/.badges/dark/signature.svg#gh-dark-mode-only"></a>
<a href="https://github.com/halil-pan/hachure/actions/workflows/ci.yml?query=branch%3Amain#gh-light-mode-only"><img alt="build status" src="https://raw.githubusercontent.com/halil-pan/hachure/main/.badges/light/build.svg#gh-light-mode-only"></a>
<a href="https://github.com/halil-pan/hachure/actions/workflows/ci.yml?query=branch%3Amain#gh-dark-mode-only"><img alt="build status" src="https://raw.githubusercontent.com/halil-pan/hachure/main/.badges/dark/build.svg#gh-dark-mode-only"></a>
<a href="https://github.com/halil-pan/hachure/blob/main/LICENSE#gh-light-mode-only"><img alt="license: MIT" src="https://raw.githubusercontent.com/halil-pan/hachure/main/.badges/light/license.svg#gh-light-mode-only"></a>
<a href="https://github.com/halil-pan/hachure/blob/main/LICENSE#gh-dark-mode-only"><img alt="license: MIT" src="https://raw.githubusercontent.com/halil-pan/hachure/main/.badges/dark/license.svg#gh-dark-mode-only"></a>
<!-- /hl-brand:block:halio-badges -->

Hachure 集中维护品牌视觉规范、设计数值、相关素材和使用说明，并通过网站与 Agent Skill 帮助人和 AI 使用同一套规则。

当前规范版本为 **0.8.0**。在 Halio 海蓝主题、Hampe 字体、Kubai Line 功能图标、刻线 Logo 和「规范工作台」插画的基础上，确认交互与反馈色、排版层级和网页布局数值。

**独立网站首版已上线**。可在线阅读颜色规范、切换明暗色板并复制色值，也可以发现和下载 Hachure Skill。[独立网站](https://halil-pan.github.io/hachure/) · [颜色规范](https://halil-pan.github.io/hachure/guidelines/colors/) · [Agent 使用指南](https://halil-pan.github.io/hachure/agent/)

## 从这里开始

- 阅读[规范概览](guidelines/overview.md)与[现有 README 规则](guidelines/applications/readme.md)。
- 查看[已确认的主题色与用法](guidelines/colors.md)，具体色值和明暗用途映射见[颜色 token](tokens/colors.json)。
- 使用[字体与排版](guidelines/typography.md)、[布局与控件](guidelines/layout.md)和 [DTCG／CSS 导出](tokens/README.md#设计工具与网页)。[Hampe 规范应用样张](assets/fonts/hampe/specimen-issue-4.html)展示它们在同一页面上的用法。
- 查看已完成 #2 的[视觉方向与字体角色决定](docs/decisions/issue-2-direction.md)，打开[明暗主题字体比较页](docs/previews/visual-direction.html)；A 方案已确认。
- 查看已确认的[中性色与字体回退决定](docs/decisions/issue-2-foundations.md)，可在[比较页](docs/previews/foundations.html)切换明暗与系统回退；蓝灰完整推荐方案已采用。
- 查看[视觉素材目录](assets/README.md)与[设计数值说明](tokens/README.md)。
- 预览[正式 Logo 与插画](docs/previews/cutlines.html)，从 [Logo 素材](assets/logos/README.md)和[插画素材](assets/illustrations/README.md)选取适合的 SVG。
- 查看[图标使用与定制规则](guidelines/imagery.md)和[首批 Kubai Line SVG](assets/icons/kubai-line/README.md)。
- 从 #3 的 [Hampe 素材说明](assets/fonts/hampe/README.md)取得完整字体、网页 CSS、可编辑样张与原始许可。
- 安装或维护 Skill：见[使用说明](docs/getting-started.md)。
- 从 [GitHub 路线图总览](https://github.com/halil-pan/hachure/issues/1)逐项推进；阶段说明见[后续完善计划](docs/roadmap.md)。

## 目录

| 位置 | 用途 |
| --- | --- |
| `brand.json` | 品牌身份、规范版本、确认状态和决策记录 |
| `guidelines/` | 视觉规则与不同场景的应用规范，正文只在这里维护 |
| `tokens/` | 可供程序读取的具体数值；待定值暂不进入 `values` |
| `assets/` | Logo、字体、图标和插画等视觉素材 |
| [`site/`](site/README.md) | Nimbus／Astro 站点源码、预览命令与 GitHub Pages 部署说明 |
| `skills/hachure/` | 可以独立安装的 Skill、参考资料、脚本和模板 |
| `docs/` | 使用、贡献、发布说明及完善计划 |
| `scripts/` / `tests/` | 生成 Skill、检查内容一致性及行为测试 |

网站可直接读取规范源或使用导出文件，Skill 随包携带生成快照。修改数值后先运行 `npm run build:tokens`，再运行 `npm run build:skill`。

## 使用 Skill

当前远程版本的安装命令：

```sh
npx --yes skills add halil-pan/hachure --skill hachure --agent codex --global --yes
```

安装后在 Agent 会话中使用 `$hachure` 或“使用 hachure，为当前项目整理 README”。源码维护者按[本地安装说明](docs/getting-started.md#从本地源码使用)链接 `skills/hachure`。

Skill 附带 README 批量更新助手，运行需要 **Node.js 20+、Git 2.35+**。它只处理选定、已登记的产品，生成计划后按授权应用，不自动提交、推送或发布网站。

## 本地维护与检查

内容构建仅使用 Node.js 内置模块，无需安装 npm 依赖；字体获取与导入行为测试另需 Python 3.10+ 标准库：

```sh
npm run build:tokens
npm run build:skill
npm run check
npm test
```

维护流程见[贡献说明](docs/contributing.md)；本次目录调整的迁移关系和未完成项见[后续完善计划](docs/roadmap.md)。

## 许可

[MIT](LICENSE) · [halil-pan](https://github.com/halil-pan)

Hampe 字体按 SIL OFL 1.1 分发，保留[原始许可与上游声明](assets/fonts/hampe/README.md)。其他素材接入时保留各自许可。
