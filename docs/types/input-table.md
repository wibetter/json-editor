# 表格选择 `input-table`

## 何时使用

对照名称和字段名选择指标，同时保留单位等未展示的信息。字段值为行对象或行对象数组。

## 代码演示

### 从表格选择主指标和对比指标

展开「主指标」，搜索 `orders`，按 Enter 选择订单量。查看 `metric.unit`，即使单位没有显示在列中，仍能读到「单」。

<ManualDemo name="input-table" title="从表格选择主指标和对比指标" height="620">

![表格选择示例，从表格选择主指标和对比指标](/images/configuration-types/input-table.png)

</ManualDemo>

### 多选与清空

展开「对比指标」，逐行选择。搜索只匹配展示列，使用方向键移动，Enter 选择，Esc 关闭。清空单选写入 `""`，多选写入 `[]`。显式清空后再加载，空值优先于默认值。

![对比指标勾选订单量和访客数](/images/configuration-types/input-table-multiple.png)

下拉框随可用宽度伸缩。若无法展开，请检查是否有有效列以及每一行的标识是否唯一。

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/input-table.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `columns` | 数组 | 必填，列名 name 对应行属性，label 为表头 |
| `options` | 对象数组 | 候选行按原始类型的唯一标识匹配 |
| `multiple` | boolean | 默认单选，开启后按选择顺序保存 |
| `showSearch` | boolean | 允许搜索，默认开启 |
| `allowClear` | boolean | 允许清空，默认开启 |
| `default` | 对象或数组 | 用于回显的完整行 |
| `placeholder` | string | 未选时默认显示「请选择」 |
| `readOnly` | boolean | 仅展示已选值 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

仅将主指标改为「订单量」后，`onChange` 返回以下完整对象。

```json
{
  "metric": {
    "key": "orders",
    "label": "订单量",
    "unit": "单"
  },
  "compare": [
    {
      "key": "orders",
      "label": "订单量",
      "unit": "单"
    },
    {
      "key": "visits",
      "label": "访客数",
      "unit": "人"
    }
  ]
}
```

标识依次取 `key`、`value`、`label` 中首个有效值，数字 `0`、字符串 `"0"` 和布尔值 `false` 分别匹配。回显文字依次取 `label`、`value`、`key`。候选项更新后按标识匹配新文案，保存过的行对象仍保留原数据。
