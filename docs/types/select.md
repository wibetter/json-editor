# 下拉选择 `select`

## 何时使用

可选项较多，需要搜索，或要同时保存文案和值。字段值为选项值、对象或对应数组。

## 代码演示

### 选择多个可见指标

删除「订单量」，再搜索并加入「访客数」。观察 `visibleMetrics` 数组中各项的值。

<ManualDemo name="select" title="选择多个可见指标" height="420">

![下拉选择示例，选择多个可见指标](/images/configuration-types/select.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/select.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `options` | 数组 | 提供 label 与 value |
| `multiple` | boolean | 多选时返回数组 |
| `withLabel` | boolean | 每项保留 label 和 value |
| `showSearch` | boolean | 允许搜索，默认开启 |
| `allowClear` | boolean | 允许清空，默认开启 |
| `defaultActiveFirstOption` | boolean | 控制首项激活，默认关闭 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

删除订单量并加入访客数后，`onChange` 返回以下完整对象。

```json
{
  "visibleMetrics": [
    "revenue",
    "visits"
  ]
}
```

开启 `withLabel` 时，单选会得到包含 `label` 和 `value` 的对象，多选得到这类对象的数组。需要保存单位等自定义属性时用[表格选择](./input-table.md)。
