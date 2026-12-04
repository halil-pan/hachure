# Logo

Hachure 使用已确认的第二轮「刻线」标识，由斜切 H 和 Hampe Sans Bold 字标组成。正式文件位于仓库 `assets/logos/cutlines/`，尺寸与留白数值由 [Logo token](../tokens/logo.json) 维护。

## 选择变体

| 场景 | 使用文件 |
| --- | --- |
| 站点页头、规范封面、签名 | 浅色底使用 `lockup-light.svg`，深色底使用 `lockup-dark.svg` |
| 只显示符号 | 使用 `mark.svg`，窄空间使用切口加宽的 `mark-small.svg` |
| 浏览器标签页 | 使用带底板的 `favicon-light.svg` 或 `favicon-dark.svg`，深浅切换可通过 `prefers-color-scheme` 选择 |
| 单色及反白 | 亮底黑色使用 `lockup-mono.svg`，深色实底使用 `lockup-reverse.svg` |

符号文件内联时用 `currentColor` 随主题着色，主色取相应主题的 `primary`。彩色横排和 favicon 已写入主题颜色，适合直接作为图像使用。横排字标在 SVG 中已转成轮廓。

## 尺寸与留白

- 网页横排最小显示宽度读取 `lockupMinWidthPx`。空间更紧时切换符号，避免压缩横排字标。
- 方形符号从 `markMinSizePx` 起用主标，低于该尺寸时用小尺寸标识。小尺寸标识和 favicon 分别读取 `smallMarkMinSizePx`、`faviconMinSizePx` 作为下限。
- 横排和独立符号的四边留白，从显示时的 SVG 外框向外量取。每边至少为 SVG 显示高度乘以 `clearSpaceRatio`，适用于邻近文字、控件、容器边缘和其他标志。例如，高 32 px 的标识每边留 8 px。浏览器 favicon 使用文件内的安全区。

## 背景与组合

优先使用对应主题的平静纯色底，保持切口和字标边缘清楚。如果背景有摄影、密纹或高反差区域，先为 Logo 留出实色区域，再选对应的彩色、单色或反白版。网站页头若把 Logo 用作主页入口，给链接提供可读名称。

调整大小时等比缩放，保持符号与字标的原始间距、切口和倾角。避免拉伸、旋转、裁切、添描边或阴影，以及自行重排字标。产品名称或其他合作标识排在留白区之外。
