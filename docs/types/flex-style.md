# 内部对齐 `flex-style`

## 何时使用

在弹性布局中组合排列方向、主轴分布与交叉轴对齐。字段值为 Flex 样式对象。

## 代码演示

### 让操作按钮靠右居中

第一行选择横向排列，第二行选择主轴末端，第三行选择交叉轴居中。切到纵向观察各行图标和对齐方向的变化。

<ManualDemo name="flex-style" title="让操作按钮靠右居中" height="420">

![内部对齐示例，让操作按钮靠右居中](/images/configuration-types/flex-style.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/flex-style.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `default.flexDirection` | string | 主轴方向，例如 row 或 column |
| `default.justifyContent` | string | 主轴分布，例如 space-between |
| `default.alignItems` | string | 交叉轴对齐，例如 center |
| `readOnly` | boolean | 禁用方向与对齐按钮 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

表单的初始值如下。修改后，在 `onChange` 返回的完整对象中查看 `layout`。

```json
{
  "layout": {
    "flexDirection": "row",
    "justifyContent": "flex-end",
    "alignItems": "center"
  }
}
```

容器还需要设置 `display: flex`。把返回的 `layout` 合并到容器样式里，`justifyContent` 沿主轴生效，`alignItems` 沿交叉轴生效。
