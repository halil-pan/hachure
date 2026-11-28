# 设计数值

本目录是颜色、字体与布局数值的唯一维护来源。当前均为待定占位，尚无可直接应用的品牌数值。

| 文件 | 内容 |
| --- | --- |
| [colors.json](colors.json) | 主色、强调色和明暗背景、文字角色 |
| [typography.json](typography.json) | 正文、标题及代码字体角色 |
| [layout.json](layout.json) | 间距、圆角等布局数值的预留位置 |

当前文件使用简单的项目内部格式：`status` 标明确认状态，`values` 仅保存已确认值，`pendingRoles` 记录待完善项。空对象不等于零值或产品默认值。这些占位文件尚未声明符合 DTCG 格式；正式接入设计数值工具时，再确认交换格式与导出方式。

修改时同步更新 `brand.json` 中对应的确认状态和决策记录，再运行 `npm run build:skill`。网站以后直接读取这里的源文件；Skill 使用生成的快照。
