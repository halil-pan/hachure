# 使用说明

## 阅读规范与使用素材

从[规范概览](../guidelines/overview.md)开始。基础主题色采用 Halio 海蓝配色，明暗用途见[颜色规范](../guidelines/colors.md)。标题与正文采用 Hampe Sans，代码采用 Hampe Mono，见[字体规范](../guidelines/typography.md)。功能图标优先使用 Kubai Line 原版，品牌素材使用[刻线 Logo](../guidelines/logo.md)和[规范工作台插画](../guidelines/imagery.md#品牌插画)。[素材目录](../assets/README.md)提供字体获取方式和正式 SVG。[网页预览](previews/cutlines.html)展示 Logo 尺寸、留白及两种插画构图。

## 从本地源码使用

完整仓库存放在普通项目目录。先在仓库根目录生成并检查 Skill：

```sh
npm run build:skill
npm run check
npm test
```

把 `skills/hachure` 目录链接到 Agent 的技能目录。以 Codex 的常见入口为例；已有可用的 `~/.codex/skills/hachure` 入口也可以继续使用：

```sh
HACHURE_REPO="$PWD" # 当前目录是 hachure 仓库根目录
HACHURE_SKILLS_ROOT="$HOME/.agents/skills"
if [ -e "$HACHURE_SKILLS_ROOT/hachure" ] || [ -L "$HACHURE_SKILLS_ROOT/hachure" ]; then
  echo "已有入口；先核对内容与本地配置，再决定如何迁移。"
else
  mkdir -p "$HACHURE_SKILLS_ROOT"
  ln -s "$HACHURE_REPO/skills/hachure" "$HACHURE_SKILLS_ROOT/hachure"
fi
```

其他 Agent 按其实际配置选择入口目录；复制安装时只复制完整的 `skills/hachure/`，其中已包含必需的规范快照、脚本和模板。开启或刷新会话后使用 `$hachure` 或“使用 hachure”。

## 从 GitHub 安装

```sh
npx --yes skills add halil-pan/hachure --skill hachure --agent codex --global --yes
```

此命令安装远程已提交版本。本地未提交的目录调整不会通过 GitHub 安装获得。长期维护源码时使用源码链接，避免安装更新覆盖维护目录。

## 为产品整理 README

```text
使用 hachure，为当前项目整理 README。
沿用共享规则，保留本项目的真实功能、安装方式和验证结果。
本次不要提交或推送。
```

## 登记产品及本机路径

公开登记信息在 [products.json](../skills/hachure/references/products.json)，当前登记 HL Converge、Hachure、Hampe 与五个马拉松小程序（配速计算器、赛事日历、补给、训练计划、今日跑步）。按本次需求选择产品；不扫描账户下的其他仓库。登记不代表自动迁移，这次 Halio 徽章只应用到明确选定的 Hachure 与 Hampe README。

在 `skills/hachure/local-products.json` 中保存本机路径，或通过 `--roots` 指定仓库外的映射。参考 [映射示例](../skills/hachure/assets/local-products.example.json)。该本机文件由 Git 忽略，不进入生成的 Skill 快照。

## 批量计划与应用

助手需要 Node.js 20+ 和 Git 2.35+；以下命令从仓库根目录运行：

```sh
HACHURE_RUN_DIR="$(mktemp -d)"
node skills/hachure/scripts/brand-sync.mjs plan \
  --recipe skills/hachure/assets/add-feedback.example.json \
  --project hl-converge --out "$HACHURE_RUN_DIR/plan.json"
cat "$HACHURE_RUN_DIR/plan.json"
```

计划包含产品 README 全文与本地路径，留在本机并核对 `before`、`after`。得到当前任务的应用授权后：

```sh
node skills/hachure/scripts/brand-sync.mjs apply "$HACHURE_RUN_DIR/plan.json"
```

相同状态下重复应用不会重复插入内容。规则、目标文件或仓库身份变化后需要重新生成计划。助手不提交、推送、切分支或发布网站；更完整的配方与异常说明见 [批量更新参考](../skills/hachure/references/batch-updates.md)。
