# 结构化属性

一张卡片有一组标题和单位，用[对象](#对象-object)，组件从 `content.title` 和 `content.unit` 取值。同一张图表有多条系列，用[数组](#数组-array)，组件按 `series[0].name`、`series[1].name` 读取各行。

- 字段固定，只想调整顺序时，修改对象的 `propertyOrder`。
- 要让用户自行增删行时，用 `items` 定义一行。需要每行的开关独立生效时，见[数组行中的作用域](../guide/linkage.md#数组行中的作用域)。
- 只想从现成的候选行中勾选几项时，使用[表格选择](./selection.md#表格选择-input-table)。

下方示例可用[最小示例](./index.md)运行。要配置请求地址、请求头和参数，见[数据源配置](./data-source.md)。

<!--@include: ./index.md#structure-->
