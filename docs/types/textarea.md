# 多行文本 `textarea`

## 何时使用

填写多行说明、统计口径或换行提示，展示端自行控制换行。字段值为含换行的字符串。

## 代码演示

### 输入两行指标口径

在第二行后另起一行，输入「不含退款订单」，再点击输入框外部。查看 `summary` 中的换行符。

<ManualDemo name="textarea" title="输入两行指标口径" height="420">

![多行文本示例，输入两行指标口径](/images/configuration-types/textarea.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/textarea.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `default` | string | 用换行符分隔各行 |
| `placeholder` | string | 空白时说明填写要求 |
| `isRequired` | boolean | 传递必填标记 |
| `readOnly` | boolean | 只展示原文 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

补充第三行并移开焦点后，`onChange` 返回以下完整对象。

```json
{
  "summary": "统计已支付订单\n每小时更新\n不含退款订单"
}
```

JSON 中的 `\n` 代表换行。业务页面要保留换行时，可给展示元素设置 `white-space: pre-wrap`。需要加粗、列表等排版时使用[富文本](./text-editor.md)。
