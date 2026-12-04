# 设计数值

本目录维护颜色、字体、标识与布局数值。

| 文件 | 内容 |
| --- | --- |
| [colors.json](colors.json) | 海蓝主题、蓝灰中性色、明暗交互与反馈角色；`themes` 负责用途映射，`scales.neutral` 负责色阶映射 |
| [typography.json](typography.json) | 字体家族和回退链、标题／正文／代码样式，以及字距和段落间距 |
| [logo.json](logo.json) | 刻线 Logo 的网页最小显示尺寸和外部留白比例，含小尺寸符号与 favicon |
| [layout.json](layout.json) | 间距、圆角、控件点击尺寸和键盘焦点尺寸 |

源文件使用 Hachure 的内部格式。`status` 标明确认状态，`values` 仅保存已确认值，`pendingRoles` 记录待完善项。颜色文件的 `themes` 把明暗主题中的用途映射到 `values` 的名称。先选主题，再解析对应值。存在待定角色时沿用产品当前的可用值。

## 设计工具与网页

- 设计工具可取[浅色包](exports/light.tokens.json)或[深色包](exports/dark.tokens.json)。每个文件可独立读取，包含 sRGB 色板、主题语义别名、字体家族与排版组合、布局尺寸、Logo 尺寸与比例。导入时检查工具支持的类型和别名。[DTCG 2025.10](https://www.designtokens.org/tr/2025.10/)
- 网页加载 [hachure.css](exports/hachure.css)。`--hachure-color-*` 为明暗颜色，`--hachure-font-*` 为字体族，`--hachure-type-*` 为排版，间距、圆角、点击区和焦点分别使用 `--hachure-spacing-*`、`--hachure-radius-*`、`--hachure-target-*` 和 `--hachure-focus-*`。Logo 尺寸与比例使用 `--hachure-logo-*`。根元素设置 `data-theme="light"` 或 `data-theme="dark"` 可以覆盖系统主题。字体文件由产品通过 `@font-face` 加载。

修改源文件时同步更新 `brand.json` 的相应状态和决策记录，再运行 `npm run build:tokens` 与 `npm run build:skill`。网页导出和 Skill 快照均由源文件生成。
