# 富文本 `text-editor`

## 何时使用

编辑带段落、强调和列表的公告或帮助内容。字段值为 HTML 字符串。

## 代码演示

### 给报表说明加粗

展开「报表说明」，选中第二段的「已支付」，点工具栏的加粗按钮。观察 `richText` 中对应的 HTML 标记。

<ManualDemo name="text-editor" title="给报表说明加粗" height="580">

![富文本示例，给报表说明加粗](/images/configuration-types/text-editor.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/text-editor.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `default` | string | 初始 HTML |
| `placeholder` | string | 空白内容提示 |
| `readOnly` | boolean | 限制内容修改 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

表单的初始值如下。修改后，在 `onChange` 返回的完整对象中查看 `richText`。

```json
{
  "richText": "<p><strong>指标口径</strong></p><p>只统计已支付的订单，每小时更新。</p>"
}
```

不同编辑操作可能产生等效的 HTML 标记，按内容和排版验收。直接维护标签时使用 [HTML 源码](./htmlarea.md)。业务端展示外部 HTML 前应按允许的标签和属性处理内容。
