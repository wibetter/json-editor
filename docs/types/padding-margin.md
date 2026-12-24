# 内外边距 `padding-margin`

## 何时使用

调整卡片内部留白及它与相邻组件的距离，支持四边统一设置或逐边编辑。字段值为含 margin、padding 和 quantity 的对象。

## 代码演示

### 分别设置内边距和外边距

外边距输入 4，内边距保持 8。再切到分边模式，只修改内边距的上侧，检查 `paddingMargin.padding`。

<ManualDemo name="padding-margin" title="分别设置内边距和外边距" height="420">

![内外边距示例，分别设置内边距和外边距](/images/configuration-types/padding-margin.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/padding-margin.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `properties.margin.default` | string | 外边距 CSS 简写 |
| `properties.padding.default` | string | 内边距 CSS 简写 |
| `properties.quantity.default` | string | 纯数字输入使用的默认单位 |
| `autoComplete` | boolean | 启用数值建议 |
| `options` | 数组 | 字段候选值优先，未设时使用实例 GlobalOptions |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

表单的初始值如下。修改后，在 `onChange` 返回的完整对象中查看 `paddingMargin`。

```json
{
  "paddingMargin": {
    "margin": "0",
    "padding": "8px 8px 8px 8px",
    "quantity": "px"
  }
}
```

统一模式一起调整四边，分边模式按上、右、下、左编辑。渲染卡片时把 `margin` 和 `padding` 传给 CSS，`quantity` 用于记录输入单位。
