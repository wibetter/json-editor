# 单行文本 `input`

## 何时使用

命名指标、按钮或栏目，允许用户在推荐文案之外自由填写。字段值为字符串。

## 代码演示

### 给指标命名

把「成交额」改成「实收金额」，按回车或移开焦点。面板下方的 `metricName` 会同步更新。

<ManualDemo name="input" title="给指标命名" height="420">

![单行文本示例，给指标命名](/images/configuration-types/input.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/input.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `placeholder` | string | 留空时的提示文字 |
| `autoComplete` | boolean | 开启输入建议，默认关闭 |
| `options` | 数组 | 每项用 value 提供候选词，未设置时可读实例的 GlobalOptions |
| `isRequired` | boolean | 普通文本输入框传递必填标记 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

按回车提交「实收金额」后，`onChange` 返回以下完整对象。

```json
{
  "metricName": "实收金额"
}
```

候选词只起提示作用。希望严格从列表中取值时，使用[下拉选择](./select.md)。示例采用普通输入框，开启 `autoComplete` 后可用 `"options": [{"value":"成交额"}]` 提供候选。
