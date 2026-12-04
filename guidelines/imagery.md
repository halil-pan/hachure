# 图形与图像

通用功能图标的使用和定制规则已确认，记入 Hachure 0.6.0。插画、摄影及其构图规则继续评审。

## 选用功能图标

Hachure 的通用功能优先使用 **Kubai Line** 原版线框图标。按实际功能选用并记录上游版本，项目需要新增图标时再补。首批六枚来自 `kubai-icons-static@0.21.1`，分别是文档 `file-text`、字体 `type`、下载 `download`、色板 `palette`、设置 `settings` 和搜索 `search`。[Kubai Line 使用说明](https://icons.kubai.design/docs/guides/line/)

原版 SVG 使用 24 × 24 网格、默认线宽 2 和圆头线条。同一组按钮或菜单保持一致的线框风格。网页内联 SVG 可用 `currentColor` 跟随控件文字色，明暗和强调色由产品主题提供。使用外部 SVG 文件的场景按需导出对应颜色。`16／20／24 px` 是首批图标的预览尺寸，应用时检查产品实际使用的尺寸和背景。[颜色规范](colors.md)

## 按改动范围选择方式

1. **调整外观。** 颜色和显示尺寸优先由组件或样式设置。需要改变线宽或选用双色、实心等变体时，使用上游组件提供的参数，或导出所需的静态 SVG。同一组控件按实际尺寸检查轮廓辨识度和视觉重量。[线宽与变体](https://icons.kubai.design/docs/guides/line/)
2. **修改少数轮廓。** 从 MIT 发布包中的最接近图标开始，另存定制 SVG。记录它的用途、上游图标名、版本和具体改动，后续直接复用该文件。同一功能的不同产品可以沿用同一份定制稿。[静态 SVG 发布包](https://www.npmjs.com/package/kubai-icons-static)
3. **补画新图标或制作多种变体。** 在本地按需使用官方 `kubai-line` Skill，参考最接近的图标进行绘制和检查。确定成品后导出实际会使用的 SVG。需要持续重导、多字重或维护动效时，一并保存自己编写的绘制定义，并按上游许可维护所依赖的工具。[官方绘图 Skill](https://github.com/kubai087/kubai-icons/blob/master/styles/line/SKILL.md)

例如，文档按钮直接用 `file-text`，深色页面按主题设置它的颜色。遇到上游缺少的功能图标，先从最相近的轮廓判断能否局部改形，再决定是否需要用 Skill 补画。已有 SVG 可以直接使用，绘图 Skill 在制作或重新导出时使用。

## 归档与许可

原版放在 Hachure 仓库的 `assets/icons/kubai-line/`，保留原文件名、版本、来源和 MIT 许可。首次加入产品专用改形或自制图标时，放在 `assets/icons/custom/` 并记录用途、来源、改动、导出变体和许可。面向实际使用逐枚收录，后续优先复用已归档的成品。

Kubai 的发布版图标和组件包采用 MIT。复用或分发其图标及修改版时，保留原版权声明和许可文本。`kubai-line` 绘图 Skill 适用单独的 Kubai Icons License。在 Hachure 的工作流里，官方 Skill 放在本地工具目录，公开仓库保存获准分发的素材和 Hachure 自己编写的使用规则。[上游许可范围](https://github.com/kubai087/kubai-icons/blob/master/LICENSING.md)

## 插画与摄影

插画和摄影的构图、裁切、留白与配色仍待确认。确认的插画存放在 Hachure 仓库的 `assets/illustrations/`。
