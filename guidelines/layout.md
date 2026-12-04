# 布局与控件

0.8.0 确认网页共用的间距、圆角、控件点击区和键盘焦点尺寸。实际数值读取 [layout.json](../tokens/layout.json)。

| 位置 | 选值 |
| --- | --- |
| 同组图标与文字、紧邻标签 | `spacing` 的小档，用于表达关系 |
| 相邻控件、表单或卡片内边距 | `spacing` 的中档，给内容留出折行空间 |
| 页头、区块和页尾之间 | `spacing` 的大档，体现内容分组 |
| 按钮、输入框、选择器 | `radius.control` |
| 卡片、内容面板 | `radius.panel` |
| 主要操作、主题切换和表单控件 | `target.control-min`，检查实际可点击区域。行内链接沿用段落行高 |
| 键盘焦点 | `focus.width` 和 `focus.offset`，搭配当前主题的 `focusRing` |

使用自绘下拉箭头时，箭头距行末边框用 `spacing.3`，文本行末内边距用 `spacing.3 + spacing.4`。保留原生选择行为和键盘操作，系统强制颜色模式下恢复原生箭头。

正文和表单按内容实际折行设置断点。验证窄屏、较长标签、文字放大和焦点描边。容器最大宽度、断点、阴影及动效由产品按实际场景决定。[WCAG 2.2 点击目标尺寸](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
