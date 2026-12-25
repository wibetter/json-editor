# 尺寸与样式 {#样式控件}

<span id="尺寸与样式"></span>

对照组件的样式接口选择。单个 CSS 值、组合样式对象和图表参数的写入结构不同。

[查看全部配置类型](./index.md) · [在 React 中运行示例](./index.md#run)

## 选择控件

### 颜色 `color` {#颜色-color}

为按钮、图例或标题选择固定颜色或主题变量。保存为 CSS 颜色字符串。

[查看示例与 API · 让按钮使用品牌色](./color.md)

### 带单位的数值 `quantity` {#带单位的数值-quantity}

编辑一个包含单位的长度，如间隔、宽度或字号。保存为带单位的字符串。

[查看示例与 API · 同时调整图形宽度和单位](./quantity.md)

### 内外边距 `padding-margin` {#内外边距-padding-margin}

调整卡片内部留白及它与相邻组件的距离，支持四边统一设置或逐边编辑。保存为含 margin、padding 和 quantity 的对象。

[查看示例与 API · 分别设置内边距和外边距](./padding-margin.md)

### 内部对齐 `flex-style` {#内部对齐-flex-style}

在弹性布局中组合排列方向、主轴分布与交叉轴对齐。保存为 Flex 样式对象。

[查看示例与 API · 让操作按钮靠右居中](./flex-style.md)

### 字体样式 `text-style` {#字体样式-text-style}

按需开放标题的字体、字重、颜色、行高和对齐方式。保存为文字样式对象。

[查看示例与 API · 只开放三种标题样式](./text-style.md)

### 边框 `border` {#边框-border}

设置容器四边的宽度、线型和颜色，或统一调整图表描边。保存为容器边框或图表描边对象。

[查看示例与 API · 比较卡片四边与图表描边](./border.md)

### 圆角 `border-radius` {#圆角-border-radius}

给卡片设置相同圆角，或分别编辑四角。保存为统一长度或四角对象。

[查看示例与 API · 给卡片单独设置左上圆角](./border-radius.md)

### 背景与阴影 `background-style` {#背景与阴影-background-style}

<span id="背景与阴影-background-shadow"></span><span id="让描边和阴影写入同一个对象"></span>配置卡片的底色、渐变、背景图和阴影，或为图表、嵌套选择器提供样式。保存为背景和阴影样式对象。

[查看示例与 API · 给指标卡设置底色和阴影](./background-style.md)

### 自定义样式 `css-code` {#自定义样式-css-code}

直接编写 CSS，支持放大编辑。声明和选择器解析成功后写入同一个样式对象。

[查看示例与 API · 调整卡片内边距和标题颜色](./css-code.md)
