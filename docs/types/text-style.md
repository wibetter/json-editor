# 字体样式 `text-style`

## 何时使用

按需开放标题的字体、字重、颜色、行高和对齐方式。字段值为文字样式对象。

## 代码演示

### 只开放三种标题样式

调整字号、字重和颜色，观察 `titleStyle` 对应属性。示例限制了可见控件，可以去掉 `fields` 体验完整面板。

<ManualDemo name="text-style" title="只开放三种标题样式" height="420">

![字体样式示例，只开放三种标题样式](/images/configuration-types/text-style.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/text-style.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `fields` | string[] | 允许编辑的样式属性，省略时显示默认集合 |
| `default` | 对象 | 设置 fontSize、fontWeight、color 等初值 |
| `readOnly` | boolean | 禁止修改 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

表单的初始值如下。修改后，在 `onChange` 返回的完整对象中查看 `titleStyle`。

```json
{
  "titleStyle": {
    "fontSize": 18,
    "fontWeight": "bold",
    "color": "var(--brand-color)"
  }
}
```

默认可编辑字号、字重、文字颜色、行高和字体，展开后还可设置斜体、文字装饰和对齐。限制可编辑属性会保留其他已保存样式。
