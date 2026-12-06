# 在低代码平台中使用 JSON Editor

在低代码平台里，组件库中的「指标卡」是一份可复用的组件定义，画布上的「成交额」和「订单量」则是它的两个实例。两张卡需要相同的标题、数值、单位和外观设置，各自保存的内容却不同。使用 JSON Editor 时，先为组件编写属性 Schema，再按 Schema 生成属性面板，最后由业务组件渲染实例 props。

## 设计器、属性面板与画布

| 集成位置 | 输入 | 输出与用途 |
| --- | --- | --- |
| 组件设计器 · `@wibetter/json-schema-editor` | `data={schema}` | 设计者编辑字段、默认值、排序和联动；`onChange(nextSchema)` 返回可保存的组件属性定义。 |
| 画布属性面板 · `@wibetter/json-editor` | 当前组件的 `schemaData`、选中节点的 `jsonData` | 编辑器生成表单；`onChange(nextProps)` 返回该节点的完整配置，宿主更新画布状态。 |
| 新建或回显节点 · `@wibetter/json-utils` | 组件 Schema 和已有配置 | `schema2json(schema, savedProps)` 按定义生成 JSON。接入存量组件时也可以用 `json2schema(savedProps)` 取得一份起始定义。 |
| 画布与发布页 · 业务 React 组件 | 节点的组件标识与 props | 宿主根据标识查找 `MetricCard` 等组件并传入 props。发布页只需要业务渲染器和节点数据。 |

## 区分组件定义与实例数据

以是否在指标后展示单位为例，组件 Schema 的 `content.properties.showUnit` 定义布尔控件及默认值。节点的 `props.content.showUnit` 保存本实例的选择。设计器里改字段的 `title` 会改变面板标签；改字段 key 则会改变数据路径，需要同步调整消费该属性的组件和已有节点数据。

页面节点可以使用平台自己的结构，下例是一个最小实例。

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

## 选择接入方式

- **固定组件库**可以在代码中维护 Schema，直接把 JSONEditor 嵌入属性栏。对象提供配置分组，数组适合可增删的表格列和图表系列。[配置类型参考](../types/index.md)
- **组件开放平台**可以同时接入 JSONSchemaEditor，让组件开发者在线调整字段和高级设置。需要选择数据集、指标或内部资源时，注册自己的字段控件。[设计组件属性](./schema.md) · [扩展配置类型](../advanced/custom-type.md)
- **已有页面编辑器**可以保留现有状态管理和渲染器，只在选中节点时传入 Schema 和 props。下面的示例包含属性面板、组件注册表、实时预览与保存回显。[运行指标卡示例](./quick-start.md)
