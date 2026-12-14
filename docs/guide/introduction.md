# 在低代码平台中使用 JSON Editor

假设一张报表里有两张指标卡，一张显示「成交额」，另一张显示「订单量」。它们都需要标题、数字和单位，具体内容却各不相同。可以给两张卡共用一份 **Schema**，用它描述有哪些字段、每个字段用什么控件。再给每张卡单独保存一份 **props**，记录这张卡实际显示的内容。

## 设计器、属性面板与画布

**如果字段已经确定，直接接入 JSONEditor 就可以生成属性面板。** 希望使用者也能新增字段、改标签或调整顺序时，再接入 SchemaEditor。

| 要做的事 | 使用的工具 | 传入和取回的数据 |
| --- | --- | --- |
| 定义组件有哪些属性 | `@wibetter/json-schema-editor` | `data={schema}` 打开设计树。`onChange(nextSchema)` 返回修改后的整份定义。 |
| 新建一张卡片或打开已有卡片 | `@wibetter/json-utils` | `schema2json(schema, savedProps)` 用已有值和字段默认值生成实例数据。新建时可省略第二个参数。 |
| 修改选中的卡片 | `@wibetter/json-editor` | 传入 `schemaData={schema}` 和 `jsonData={node.props}`。把 `onChange(nextProps)` 返回的完整配置写回选中节点。 |
| 在画布或发布页显示卡片 | 业务组件 `MetricCard` | 由应用根据节点的组件标识找到组件，渲染 `<MetricCard {...node.props} />`。 |

例如，用户在属性面板关闭「显示单位」。应用收到新的 `nextProps`，更新当前节点，再由卡片决定是否绘制单位。另一张卡片仍使用自己的值。这个过程可以在[指标卡示例](./quick-start.md#验证数据如何流动)里直接试验。

## 区分组件定义与实例数据

在 Schema 中，`properties.content.properties.showUnit` 定义开关的标题和默认值。在下面这个页面节点里，`props.content.showUnit` 保存这张卡片当前的开关状态。`id` 和 `component` 是示例应用用来定位节点和查找组件的字段，可以沿用你自己的命名。

```json
{
  "id": "metric-1",
  "component": "MetricCard",
  "props": {
    "content": { "title": "本月成交额", "value": 12800, "showUnit": true, "unit": "元" },
    "style": { "textStyle": { "fontWeight": "bold" } }
  }
}
```

| 要改的内容 | 修改位置 | 改完后检查 |
| --- | --- | --- |
| 把开关的标签改成「展示单位」 | 字段定义的 `title` | 共用新版 Schema 的卡片看到新标签，原来的开关值保留。 |
| 新建卡片时默认隐藏单位 | 字段定义的 `default` | 新建节点的值为 `false`。已保存的 `true` 仍优先使用。 |
| 只隐藏当前卡片的单位 | 当前节点的 `props.content.showUnit` | 画布只更新这一张卡。 |

如果要把 `showUnit` 改名为 `unitVisible`，还要一起更新 `propertyOrder`、引用它的联动表达式、组件取值代码和已保存的节点数据。只改面板文案时，改 `title` 即可。

## 选择接入方式

- **已有组件和字段定义**。从[配置类型参考](../types/index.md)复制一份与组件所需数据格式一致的 Schema，挂载 JSONEditor，先检查回调中的字段值。
- **只有现成的 JSON**。用 `json2schema(savedProps)` 生成起始定义。普通字符串很难体现它是标题、枚举值还是公式，需要再指定合适的控件。见[接入已有配置](./quick-start.md#接入已有配置)。
- **要让使用者自己设计面板**。先[接入 SchemaEditor](./schema-editor.md)，再按[添加说明字段](./schema.md)的步骤，把一个已有属性开放给使用者。
- **还缺少业务控件**。先检查已有控件能否保存所需的数据。需要将配色和角度一起编辑时，可参考[渐变配色器](../advanced/custom-type.md)。
