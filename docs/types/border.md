# 边框 `border`

## 何时使用

设置容器四边的宽度、线型和颜色，或统一调整图表描边。字段值为容器边框或图表描边对象。

## 代码演示

### 比较卡片四边与图表描边

在第一个控件只改上边的宽度，再切回全部边。第二个控件修改描边线型。对照 `frame` 和 `stroke` 的结构。

<ManualDemo name="border" title="比较卡片四边与图表描边" height="420">

![边框示例，比较卡片四边与图表描边](/images/configuration-types/border.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/border.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `borderMode` | string | theme 开放分边，chart 统一设置图表描边 |
| `bindToParent` | boolean | 图表模式下可写入父对象 |
| `default` | 对象 | 按当前模式设置 border 或 borderWidth 等属性 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

表单的初始值如下。修改后，在 `onChange` 返回的完整对象中查看 `frame`、`stroke`。

```json
{
  "frame": {
    "border": "2px dashed var(--brand-color)"
  },
  "stroke": {
    "borderWidth": 2,
    "borderType": "solid",
    "borderColor": "#333333"
  }
}
```

设计器新建时用 `theme`，手写省略模式时用 `chart`，建议显式指定。四边相同时可合并成 `border`。图表描边使用 `borderWidth`、`borderType`、`borderColor`。`border-style` 是渲染别名。
