# 颜色 `color`

## 何时使用

为按钮、图例或标题选择固定颜色或主题变量。字段值为 CSS 颜色字符串。

## 代码演示

### 让按钮使用品牌色

点色块，选一个固定色，再从主题颜色中选择品牌主色。比较 `buttonColor` 中的具体色值与变量引用。

<ManualDemo name="color" title="让按钮使用品牌色" height="550">

![颜色示例，让按钮使用品牌色](/images/configuration-types/color.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/color.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `default` | string | 十六进制、颜色函数或 CSS 变量引用 |
| `title` | string | 取色入口的标签 |
| `readOnly` | boolean | 禁止换色与清除 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

表单的初始值如下。修改后，在 `onChange` 返回的完整对象中查看 `buttonColor`。

```json
{
  "buttonColor": "var(--brand-color)"
}
```

「透明」保存 `transparent`，独立颜色控件清除时写入 `initial`。使用 `var(--brand-color)` 时，画布也要定义同名变量。编辑器自身配色见[主题品牌色](../guide/theme.md)。
