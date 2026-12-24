# 星级评分 `input-rate`

## 何时使用

选择满意度或推荐等级，允许整星或半星。字段值为数字。

## 代码演示

### 设置半星评分

移动到第四颗星的左半部，选择 3.5 分，再选择整颗星。对比 `rating` 的两次取值。

<ManualDemo name="input-rate" title="设置半星评分" height="420">

![星级评分示例，设置半星评分](/images/configuration-types/input-rate.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/input-rate.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `count` | number | 总星数，默认 5 |
| `allowHalf` | boolean | 允许半星，默认关闭 |
| `allowClear` | boolean | 允许再次点击清空，默认开启 |
| `tooltips` | string | 按星级用英文逗号分隔提示 |
| `size` | string | 星级控件尺寸，默认 default |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

选中第四颗整星后，`onChange` 返回以下完整对象。

```json
{
  "rating": 4
}
```

`tooltips` 按星级顺序填写，提示文案不会写入分值。要求始终有分数时，提供有效默认分并关闭 `allowClear`。
