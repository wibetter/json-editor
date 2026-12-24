# 复选框 `checkboxes`

## 何时使用

勾选可同时生效的图表元素或展示区域。字段值为选项值数组。

## 代码演示

### 开关多个图表元素

勾选「数据标签」，再取消「标题」。检查 `chartElements` 中包含 `legend`、`labels`，取消全部选择会得到空数组。

<ManualDemo name="checkboxes" title="开关多个图表元素" height="420">

![复选框示例，开关多个图表元素](/images/configuration-types/checkboxes.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/checkboxes.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `options` | 数组 | 每项指定 label 和 value |
| `default` | 数组 | 初始勾选的 value 集合，单项也用数组 |
| `readOnly` | boolean | 禁止增删勾选 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

添加数据标签并取消标题后，`onChange` 返回以下完整对象。

```json
{
  "chartElements": [
    "legend",
    "labels"
  ]
}
```

每项用 `value` 保存，业务组件可用 `chartElements.includes('legend')` 决定是否绘制图例。只有一项开关时可直接用[开关](./boolean.md)。
