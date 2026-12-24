# 带单位的数值 `quantity`

## 何时使用

编辑一个包含单位的长度，如间隔、宽度或字号。字段值为带单位的字符串。

## 代码演示

### 同时调整图形宽度和单位

将数值改成 75，再从右侧选择 %。查看 `width` 从 `"288px"` 变成 `"75%"`。

<ManualDemo name="quantity" title="同时调整图形宽度和单位" height="420">

![带单位的数值示例，同时调整图形宽度和单位](/images/configuration-types/quantity.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/quantity.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `properties.unit.default` | number | 初始数值 |
| `properties.quantity.default` | string | 默认单位 |
| `properties.quantity.options` | 数组 | 可选单位的 label 和 value |
| `properties.unit.placeholder` | string | 数值框提示，优先于字段的 `placeholder` |
| `autoComplete` | boolean | 开启数值候选，默认关闭 |
| `options` | 数组 | 候选数值，未指定时使用实例的 `GlobalOptions` |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

将宽度设为 `75%` 后，`onChange` 返回以下完整对象。

```json
{
  "width": "75%"
}
```

字段定义中 `unit` 表示数值，`quantity` 表示单位。切换单位会改变后缀，不做 px 与 rem 之间的物理换算。最终字符串可传给 CSS 的 `width`。
