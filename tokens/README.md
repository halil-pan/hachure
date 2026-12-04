# 设计数值

本目录维护颜色、字体、标识与布局数值。基础颜色采用 Halio 海蓝主题；标题与正文采用 Hampe Sans，代码采用 Hampe Mono。排版数值与布局仍待完善。

| 文件 | 内容 |
| --- | --- |
| [colors.json](colors.json) | 已确认的海蓝基础主题、蓝灰中性色、明暗文字与边界；`themes` 提供用途映射，`scales.neutral` 提供色阶映射 |
| [typography.json](typography.json) | 已确认的正文、标题及代码字体家族和 `values.fallbacks` 回退链；字号、字重用法、行高和间距仍待完善 |
| [logo.json](logo.json) | 刻线 Logo 的网页最小显示尺寸和外部留白比例，含小尺寸符号与 favicon |
| [layout.json](layout.json) | 间距、圆角等布局数值的预留位置 |

当前文件使用简单的项目内部格式：`status` 标明确认状态，`values` 仅保存已确认值，`pendingRoles` 记录待完善项。颜色文件的 `themes` 把明暗主题中的用途映射到 `values` 的名称；读取时先选主题，再解析对应值。`confirmed` 文件仍可有未确认的角色，不能用已确认的基础色随意填满它们。空对象不等于零值或产品默认值。当前 JSON 尚未声明符合 DTCG 格式；正式接入设计数值工具时，再确认交换格式与导出方式。

修改时同步更新 `brand.json` 中对应的确认状态和决策记录，再运行 `npm run build:skill`。网站以后直接读取这里的源文件；Skill 使用生成的快照。
