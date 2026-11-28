# Hachure

[![CI](https://github.com/halil-pan/hachure/actions/workflows/ci.yml/badge.svg)](https://github.com/halil-pan/hachure/actions/workflows/ci.yml)
[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Hachure 维护多个产品共用的品牌视觉、命名、README 和官网设计规则，并按需把共享文案批量应用到已登记的产品。

这是一个独立的 Agent Skill，附带无需 npm 依赖的 README 批量更新脚本。可供 Codex、Claude Code、OpenCode 和 Oh My Pi 读取；脚本需要 **Node.js 20+、Git 2.35+**，无需构建。

当前规范版本为 **0.1.1**。品牌色、字体和图形标识仍为待定；现有规则不会替你选定这些值。目前产品清单只登记了 [HL Converge](https://github.com/halil-pan/hl-converge)。

## 安装

### 使用 Skills CLI

只想使用当前规则时，通过 [Skills CLI](https://github.com/vercel-labs/skills) 安装到 Codex：

```sh
npx --yes skills add halil-pan/hachure \
  --skill hachure --agent codex --global --yes
```

Claude Code 将 `--agent codex` 换成 `--agent claude-code`；OpenCode 换成 `--agent opencode`。也可以一次选择三者：

```sh
npx --yes skills add halil-pan/hachure \
  --skill hachure --agent codex claude-code opencode --global --yes
```

Oh My Pi 使用下面的源码链接方式，指向其原生 Skill 目录，目录规则见 [OMP Skill 文档](https://github.com/can1357/oh-my-pi/blob/main/docs/skills.md)。安装后若会话没有发现 `hachure`，重新加载或开启新会话。

### 持续维护规则：链接同一份源码

需要不断修改品牌规范、登记产品，或让多个 Agent 共用最新规则时，推荐维护一个 Git checkout，并把各 Agent 的 Skill 入口链接到它。

```sh
git clone https://github.com/halil-pan/hachure.git
cd hachure
HACHURE_REPO="$PWD"
```

按使用的 Agent 选择入口目录；下表为默认配置，使用自定义配置目录或 OMP profile 时换成实际目录：

| Agent | Skill 入口目录 |
| --- | --- |
| Codex | `~/.agents/skills` |
| Claude Code | `~/.claude/skills`，可随 `CLAUDE_CONFIG_DIR` 调整 |
| OpenCode | `~/.config/opencode/skills`，可随 `XDG_CONFIG_HOME` 调整 |
| Oh My Pi | `~/.omp/agent/skills`；命名 profile 通常为 `~/.omp/profiles/<name>/agent/skills` |

例如安装到 Codex；安装到 Oh My Pi 时，把第二行改成 `HACHURE_SKILLS_ROOT="$HOME/.omp/agent/skills"`：

```sh
HACHURE_REPO="$PWD" # 当前目录须为刚克隆的 hachure 根目录
HACHURE_SKILLS_ROOT="$HOME/.agents/skills"
if [ -e "$HACHURE_SKILLS_ROOT/hachure" ] || [ -L "$HACHURE_SKILLS_ROOT/hachure" ]; then
  echo "已有 hachure；请先核对现有规则和本地配置，再决定是否替换入口。"
else
  mkdir -p "$HACHURE_SKILLS_ROOT"
  ln -s "$HACHURE_REPO" "$HACHURE_SKILLS_ROOT/hachure"
fi
```

这组链接命令适用于 macOS/Linux。Windows 可使用前三个 Agent 的 Skills CLI 安装；Oh My Pi 可把完整仓库内容复制到其 Skill 目录，并手动保持版本一致。这里没有完成 Windows 或四个真实客户端的交互验收。

两种安装方式选一种。源码链接让多个入口读取同一份规则；复制安装得到的是快照。在链接的源码上不要再运行 `skills add` / `skills update` 覆盖安装，避免丢失本地维护内容。已有可用入口也无需为了换目录而重复安装。

## 怎么使用

安装后直接在 Coding Agent 会话中描述任务。跨 Agent 都可以用“使用 hachure……”；Codex 也可以显式输入 `$hachure`，Oh My Pi 在启用 Skill 命令时可用 `/skill:hachure`。

**给新产品整理 README：**

```text
使用 hachure，为当前项目整理 README。
沿用共享命名和文档规范，保留本项目真实的安装命令和功能说明。
先检查现有内容，再完成修改；本次不要提交或推送。
```

**记录已确定的设计选择：**

```text
使用 hachure，把我本次确认的品牌色和字体记录到规范中，
更新规范版本和决策记录。本次只更新规则，不修改其他产品。
```

这类规则修改应在统一维护的源码仓库中完成。字体或颜色尚未确认时，继续保留 `pending` 和 `null`；不用先填示例值才能整理 README。

**预览一轮批量修改：**

```text
使用 hachure，计划给 hl-converge 的 README 添加统一的反馈入口。
读取登记信息和本地路径，使用 add-feedback.example.json 生成计划，
给我看实际修改前后的内容。本次只预览，不应用、不提交、不推送。
```

**直接完成已明确范围的批量修改：**

```text
使用 hachure，把 README 中的统一反馈说明更新为我刚确认的文案。
先更新共享规范，再应用到所有已登记产品，检查每个产品的实际差异。
保留其他改动，完成后汇报修改和跳过的项目。本次不要提交或推送。
```

“所有已登记产品”只包括产品清单中的项目。Skill 不会扫描账户下的所有 GitHub 仓库，也不会在后台自动同步。

## 登记产品和本地目录

批量更新需要两份信息：

1. **公开产品清单**：[references/products.json](references/products.json)，记录产品 ID、名称、GitHub 仓库、可改的 README 路径、官网和例外。
2. **私有本地映射**：仓库根目录的 `local-products.json`，把产品 ID 映射到本机 checkout 根目录。该文件已被 Git 忽略，不上传。

已有 HL Converge 的登记项。添加新产品时，按现有结构增加条目；没有官网就保留 `website: null`。脚本只接受已登记的 Markdown README，且本地 `origin` 必须与登记的 GitHub 仓库一致，支持 HTTPS 和 `git@github.com:...` 地址。

在 Skill 的实际源码根目录创建本地映射（替换为自己的绝对路径）：

```json
{
  "hl-converge": "/absolute/path/to/hl-converge"
}
```

可以参考 [assets/local-products.example.json](assets/local-products.example.json)。保留已有映射再添加条目。也可将映射放到仓库外，在生成计划时传入 `--roots /path/to/roots.json`。

## 批量更新：完整操作

**更新规则**与**应用规则**是两件事。规则改变时，先修改 [references/brand.json](references/brand.json) 及相关说明，递增 `brandVersion` 并记录已确认的决定；随后为选定产品生成修改计划。只有修改操作内容而没有改变共享规则时，无须虚增规范版本。

以下命令都在 Skill 的实际源码根目录运行。示例会给选中的产品添加或更新“反馈”段落；运行前先检查 [assets/add-feedback.example.json](assets/add-feedback.example.json) 是否符合本次意图。

### 1. 生成计划，不改产品

```sh
HACHURE_RUN_DIR="$(mktemp -d)"
node scripts/brand-sync.mjs plan \
  --recipe assets/add-feedback.example.json \
  --project hl-converge \
  --out "$HACHURE_RUN_DIR/plan.json"
```

选择多个产品时重复 `--project ID`；明确要更新全部已登记产品时，将这些参数替换为 `--all`。不选择产品会报错。

计划文件必须放在所选产品仓库之外，且不能覆盖已有计划文件。它包含本地路径和 README 全文，应留在本机，不提交到 GitHub。

### 2. 检查实际内容

```sh
cat "$HACHURE_RUN_DIR/plan.json"
```

重点查看每个文件的 `before`、`after` 和所选产品。终端摘要只显示路径和哈希，不代表已完成内容审阅。也可以让 Agent 展示计划里的实际文字差异。只要求预览时，到这里结束。

### 3. 应用计划并检查差异

```sh
node scripts/brand-sync.mjs apply "$HACHURE_RUN_DIR/plan.json"
git -C /absolute/path/to/hl-converge diff -- README.md
```

助手会先核对整批文件、当前分支与提交、仓库身份和共享规范；这些内容与计划不一致时停止，并保留产品文件。根据最新状态重新生成计划后再应用。相同状态下重复应用已完成的计划不会重复添加段落。

运行期间避免其他编辑器或 Agent 同时改同一份 README。助手使用仓库锁和原子文件替换，但不能锁住其他工具；中途失败会尝试恢复自己的写入，并保留、报告无法安全恢复的并发改动。

应用后仍是本地文件改动。脚本不提交、不推送、不切分支、不发布官网；需要这些操作时，在任务中明确说明。

### 自定义修改配方

`recipe` 是一个 JSON 文件，支持精确替换和带标记的段落：

```json
{
  "schemaVersion": 1,
  "changes": [
    {
      "op": "replace",
      "find": "需要替换的完整旧文案",
      "replace": "新的共享文案",
      "expectedMatches": 1
    },
    {
      "op": "upsert-block",
      "id": "feedback",
      "content": "## 反馈\n\n请到 [{{productName}} Issues]({{repository}}/issues) 提交问题。"
    }
  ]
}
```

配方中的各项按顺序执行；上面是两种操作的格式示例，按本次需求保留相应操作。支持 `{{productName}}`、`{{repository}}`、`{{githubOwner}}` 三个变量。可选 `file` 只能指定该产品已经登记的 README。

精确替换会核对匹配次数，无法匹配或数量不符时停止；若旧文案不存在而完整的新文案已经存在，则视为无需修改。段落操作通过隐藏的 `<!-- hl-brand:block:feedback -->` 与结束标记定位，首次添加，后续更新同一段，不重复追加。为兼容已有内容，更名为 Hachure 后保留原有内部标记格式。

完整规则和异常处理见 [references/batch-updates.md](references/batch-updates.md)。脚本只处理 README 文案；官网、字体和颜色变更由 Agent 按对应产品的开发流程实施、验证。

## 更新 Skill 与维护来源

| 安装方式 | 获取新版本 |
| --- | --- |
| Skills CLI 安装的快照 | `npx --yes skills update hachure --global --yes` |
| 自己维护的 Git checkout / 源码链接 | 先检查 `git status` 并保存本地规则，再用 `git pull --ff-only` 更新；有分歧时正常合并、审阅 |
| 手动复制到 Oh My Pi 等目录 | 从维护仓库重新复制完整内容，保留本地映射 |

更新可能替换安装目录中的自定义规则。长期维护自己的规范时使用 Git checkout，将规范和产品登记提交到自己的仓库；各 Agent 只链接这一处。其他使用者可 fork 后替换自己的产品清单与规则。

更新 Skill 本身不会修改产品。每次需要同步到产品时，仍要选择范围、生成并应用计划。提交共享规范也不会自动提交各产品的 README。

## 文件与验证

| 文件 | 用途 |
| --- | --- |
| [SKILL.md](SKILL.md) | Agent 入口与工作方式 |
| [references/brand.json](references/brand.json) | 规范版本、已确认决定和待定设计值 |
| [references/readme.md](references/readme.md) / [references/website.md](references/website.md) | README 与官网规则 |
| [references/products.json](references/products.json) | 公开产品清单 |
| [assets/README.template.md](assets/README.template.md) | 新产品 README 起点，可按产品调整 |
| [scripts/brand-sync.mjs](scripts/brand-sync.mjs) | 批量计划和应用助手 |

运行检查，无需安装依赖：

```sh
node --check scripts/brand-sync.mjs
node --test tests/brand-sync.test.mjs
```

行为测试覆盖多产品更新、幂等、过期计划、规则变更、仓库身份、路径越界、符号链接和锁等情况。CI 在 Linux 的 Node.js 20、22、24 上运行同一组检查；真实 Agent 客户端的交互验收需另行执行。

## 许可

[MIT](LICENSE) · [halil-pan](https://github.com/halil-pan)
