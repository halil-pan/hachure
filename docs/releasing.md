# 发布 Hachure

Hachure 网站由 GitHub Actions 构建并发布到 GitHub Pages。正式地址是 [halil-pan.github.io/hachure](https://halil-pan.github.io/hachure/)，当前使用 GitHub 的默认域名。本机 Astro 预览用于发布前验收。仓库当前只配置了 `github-pages` 部署环境。

## 发布前检查

在仓库根目录运行，站点使用与部署工作流一致的 Node.js 24。

```sh
npm run check
npm test
npm --prefix site ci
HACHURE_SITE_BASE=/hachure npm --prefix site run build
HACHURE_SITE_BASE=/hachure npm --prefix site run preview -- --port 4321
```

打开 [带 /hachure/ 子路径的本机预览](http://127.0.0.1:4321/hachure/)，检查首页、规范页、字体样张、素材下载和 Skill 安装。修改正式字体或许可时，在具有完整字体的维护检出运行 `npm run check:fonts`。修改共享规范时先更新 `brandVersion`，再运行 `npm run build:tokens` 和 `npm run build:skill`。发布记录分别写明规范版本与站点提交；同一规范版本可以对应多个站点提交。

## 发布网站与 Skill

1. 审阅差异和本地预览，取得本次提交、推送和部署授权。推送到 `main` 会触发 CI 与 Pages 两个工作流，日常发布一次推送即可。
2. 在 [Actions](https://github.com/halil-pan/hachure/actions) 核对两个运行的提交 SHA 与各自的最终结果。Pages 工作流从 GitHub 读取域名和子路径，上传包含 `.well-known/` 的 `site/dist/`，再部署到 `github-pages` 环境。需要按现有 `main` 重建时，可以在取得部署授权后手动运行 [Deploy GitHub Pages](https://github.com/halil-pan/hachure/actions/workflows/pages.yml)。
3. 打开正式网址，验证导航、手机布局、主题切换、色值复制、Hampe 字体实际加载和素材下载。检查下载的 DTCG JSON、SVG 素材包和其中的许可，同时打开 [文档索引](https://halil-pan.github.io/hachure/llms.txt)及一篇 [Markdown 规范](https://halil-pan.github.io/hachure/guidelines/colors/index.md)核对中文正文。
4. 从站点 HTML 的 `rel="ard"` 进入项目路径下的 [发现清单](https://halil-pan.github.io/hachure/.well-known/ard.json)和 [Skill 索引](https://halil-pan.github.io/hachure/.well-known/agent-skills/index.json)。只探测域名根路径 `/.well-known/` 的客户端需要从项目地址开始。使用同一次部署的索引和归档核验 SHA-256，再检查归档文件和生成清单。发布包只装入公开文件及许可，本机映射和 README 计划保存在本地。
5. 按 [站点安装说明](https://halil-pan.github.io/hachure/agent/)在临时项目的 `.agents/skills/hachure/` 中解包，重开 Codex 会话验证发现和读取。选一个已登记产品的临时克隆，用独立的 `--roots` 文件指向该克隆，运行包内的 `brand-sync.mjs plan` 和示例配方。核对计划的 before/after 及目标仓库的 `git status`。发布验收只需要生成计划。后续按用户选定的产品和范围应用规范。[配方与计划说明](../skills/hachure/references/batch-updates.md)

## 回退生产站点

从 [Pages 工作流历史](https://github.com/halil-pan/hachure/actions/workflows/pages.yml)找到最后一次已通过线上检查的部署，记录成功运行和提交 SHA。确认当前坏版本影响哪些页面、文档或下载。

- 从最新 `main` 建立临时检出，用 `git revert` 撤销有问题的提交，保留之后仍应生效的改动。先用本机 `/hachure/` 预览重建候选版本，确认需恢复的页面和 Agent 下载能打开。旧版可能缺少后来增加的页面，按目标版本检查入口。
- 获得生产回退授权后，把已验收的修复或 revert 提交按正常流程送入 `main`。等待新提交的 CI 和 Pages 部署均成功，再在正式地址重复验收，保存此次部署链接和 Skill 摘要。
- 对于原提交上的临时工作流故障，可以重新运行该次构建和部署。GitHub 重跑使用原运行的 SHA 和 ref。常规回退用新的 revert 提交，让生产源码、部署和版本记录对应同一提交。[GitHub 工作流重跑说明](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/re-run-workflows-and-jobs)

## 版本记录

| 日期 | 规范版本 | 交付范围 | 远程证据 |
| --- | --- | --- | --- |
| 2026-12-07 | 0.8.0 | 首版网站，开放首页、颜色规范与 Skill 下载。 | [提交 `c8bdcaf`](https://github.com/halil-pan/hachure/commit/c8bdcaf4c8d60981495df97727f536dd1c4ca122) · [CI](https://github.com/halil-pan/hachure/actions/runs/47829137836) · [Pages](https://github.com/halil-pan/hachure/actions/runs/47829137927) |
| 2026-12-08 | 0.8.0 | 补齐导航、规范页、互动字体样张和素材下载。 | [提交 `b02b243`](https://github.com/halil-pan/hachure/commit/b02b243db137e6cbc83a640e72136cf5d4e51122) · [CI](https://github.com/halil-pan/hachure/actions/runs/47980742705) · [Pages](https://github.com/halil-pan/hachure/actions/runs/47980742887) |

2026-12-08 验收使用线上 Skill 归档，大小 31,566 字节，包含 27 个文件，SHA-256 为 `f9802a7cd4dd30acda149d9e360cac63fac72d831d236a4cc34973f374048eb5`。隔离既有安装后，Codex CLI 0.174.0 在安装完成时识别到临时项目内的副本。归档内 19 项内容摘要通过校验，HL Converge 的临时克隆成功生成单份 README 计划，`git status` 为空。

线上移动端使用 Chromium 320 px 和 390 px 触屏模拟检查菜单、规范章节、主题、颜色复制、字体样张、JSON、SVG、ZIP 与 Skill 下载，并用 iOS 27 的 iPhone 17e 模拟器 Safari 查看颜色规范和字体样张。回退在临时检出中撤销 `b02b243`，恢复到与上次成功部署 `48b85d2` 相同的站点及规范源码。用 Node.js 24 重建后，在本机预览通过首页、颜色规范、Agent 指南和 Skill 下载校验。后续验收在 [Issue #6](https://github.com/halil-pan/hachure/issues/6) 记录。
