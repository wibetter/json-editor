# 样式控件

先对照组件的 `style` 或图表配置，确认需要的是单个值还是一组样式。用[最小示例](./index.md)运行下方 Schema，改动后在表单下方核对字段路径。

| 想调整哪里 | 选用控件 | 组件如何取值 |
| --- | --- | --- |
| 按钮颜色、元素间隔 | [颜色](#颜色-color)、[带单位的数值](#带单位的数值-quantity) | `buttonColor`、`gap` 都是字符串 |
| 卡片留白、内部排列 | [内外边距](#内外边距-padding-margin)、[内部对齐](#内部对齐-flex-style) | 读取 `paddingMargin.padding` 和 `paddingMargin.margin`，或将 `layout` 用于 Flex 容器 |
| 标题的字号、字重和颜色 | [字体样式](#字体样式-text-style) | 将 `titleStyle` 传给标题的 `style` |
| 四边、图表描边和圆角 | [边框](#边框-border)、[圆角](#圆角-border-radius) | 容器读 `frame`，图表读 `stroke`，四角从 `radius` 取值 |
| 背景色、图片、渐变或阴影 | [背景与阴影](#背景与阴影-background-style) | 按容器、图表或自定义 CSS 选择输出格式 |

**让组件跟随品牌色。** 颜色、字体、边框、背景的取色面板都能选择「主题颜色」里的「品牌色 · 主色」。保存的是 `var(--brand-color)`，各字段的写入位置见下方示例。设置编辑器本身的主色，见[主题品牌色](../guide/theme.md)。

<!--@include: ./index.md#style-->
