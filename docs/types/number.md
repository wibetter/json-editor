# 数字输入 `number`

## 何时使用

输入金额、阈值或行数，需要精确的步进和范围限制。字段值为数字。

## 代码演示

### 按半个单位调整阈值

在 9.50 的基础上点一次加号，显示变为 10.00。下方的 `threshold` 是数字 `10`，可以直接参与比较。

<ManualDemo name="number" title="按半个单位调整阈值" height="420">

![数字输入示例，按半个单位调整阈值](/images/configuration-types/number.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/number.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `minimum` | number | 下限，默认 0 |
| `maximum` | number | 上限，默认 1000000 |
| `step` | number | 步长，默认 1 |
| `precision` | number | 限定小数位数 |
| `placeholder` | string | 提示业务单位 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

从 9.50 增加一步后，`onChange` 返回以下完整对象。

```json
{
  "threshold": 10
}
```

`step` 控制加减步幅，`precision` 控制小数精度。展示端需要保留末尾零时自行格式化。要让用户选择 px 或百分比时使用[带单位的数值](./quantity.md)。
