# SchemaEditor 开发者指南

SchemaEditor 是组件属性面板的设计器，由 `@wibetter/json-schema-editor` 提供。开发者在设计树中定义字段、默认值和联动规则，宿主通过 `onChange` 取得完整 Schema。将这份 Schema 传给 JSONEditor 的 `schemaData`，再传入选中组件的 `jsonData`，即可生成编辑实例属性的表单。

## 接入设计器

组件与宿主共享 React 和 ReactDOM。两个包应使用同一版本，当前仓库的依赖声明为 `^16.9.0`。以下命令同时安装设计器和用于高级设置面板的 JSONEditor。

```bash
npm install react@16.14.0 react-dom@16.14.0 @wibetter/json-schema-editor @wibetter/json-editor
```

将以下完整定义保存为 `metric-card.schema.json`。用 `properties` 声明字段，用 `propertyOrder` 控制同层顺序。下例中，`content` 对应一组属性，`unit` 的显隐由同组开关 `showUnit` 控制。

```json
{
  "type": "object",
  "properties": {
    "content": {
      "type": "object",
      "title": "内容",
      "properties": {
        "title": {"type": "input", "title": "指标标题", "default": "本月成交额"},
        "showUnit": {"type": "boolean", "title": "显示单位", "default": true},
        "unit": {"type": "input", "title": "单位文本", "default": "元", "onShow": "showUnit"}
      },
      "propertyOrder": ["title", "showUnit", "unit"]
    }
  },
  "propertyOrder": ["content"]
}
```

创建 `SchemaWorkbench.jsx` 并在应用中挂载 `<SchemaWorkbench />`。可视化面板和源码视图共用同一份 React 状态，方便在两种视图之间来回切换。

```jsx
import React, { useState } from 'react'
import JSONSchemaEditor from '@wibetter/json-schema-editor'
import '@wibetter/json-schema-editor/lib/index.css'
import '@wibetter/json-editor/lib/index.css'
import initialSchema from './metric-card.schema.json'

export default function SchemaWorkbench() {
  const [schema, setSchema] = useState(initialSchema)
  const [view, setView] = useState('tree')

  return (
    <>
      <label>
        编辑方式
        <select value={view} onChange={event => setView(event.target.value)}>
          <option value="tree">可视化设计</option>
          <option value="inspect">查看源码</option>
          <option value="edit">编辑源码</option>
        </select>
      </label>
      <JSONSchemaEditor
        data={schema}
        onChange={setSchema}
        jsonView={view !== 'tree'}
        jsonViewReadOnly={view !== 'edit'}
      />
    </>
  )
}
```

下面是完整指标卡示例中的设计树。左到右依次是字段 key、配置类型、标题和操作按钮。

**示例效果图**

![指标卡的组件 Schema 设计树](/images/quick-start/schema-designer.png)

需要把设计结果接到属性面板和画布时，可以沿用这份 Schema 状态，并独立保存组件实例的 props。[指标卡完整接入示例](./quick-start.md)

## 编辑字段与分组

| 操作 | 对 Schema 的影响 |
| --- | --- |
| 修改 key 或标题 | 移开焦点后提交。key 决定实例的数据路径，同层 key 必须唯一。标题决定面板标签。 |
| 更换配置类型 | 以新配置类型的默认 Schema 为基础，保留原 key、标题、描述、展示 key、源码按钮和显隐设置。切换后重新检查默认值、选项和子字段。 |
| 新增、复制、删除 | 容器行的加号新增子字段，普通行的加号新增同级字段。复制会生成同级新 key。删除同时移除字段定义和对应的排序项。 |
| 拖拽或排序 | 将字段拖到目标行前后，同层移动会更新 `propertyOrder`，跨组移动会一起更新两组的 `properties` 和 `propertyOrder`。目标组有同名字段时会拒绝移动。容器行的「数据项排序」按配置类型归组。 |
| 编辑数组项 | 展开数组后编辑 `items` 模板。每一条实例数据都复用这份模板。要为每项定义多个字段，把 `items` 设为对象，再在这一行新增子字段。 |
| 编辑选项 | 展开单选框、按钮组单选或下拉选择等配置行，编辑 `options` 的 `label` 和 `value`。例如要把按钮组改为垂直排列，可在齿轮菜单设置 `vertical`，并将默认值设为某个选项的 `value`。 |

已有实例数据时，将 key 改名、跨组移动和删除字段作为 Schema 变更一起管理。如果 `content.title` 改到 `header.title`，保存新定义前也要决定如何迁移已保存的 props。仅调整同层顺序时，原数据路径仍可继续使用。[指标说明新增示例](./schema.md) · [按钮组单选](../types/selection.md#按钮组单选-button-group-select)

## 配置表格选择

1. 新增字段，将类型切换为「表格选择」（`input-table`），点击齿轮打开高级设置。
2. 在「展示列」填写 JSON 数组，例如 `[{"name":"key","label":"字段名"},{"name":"label","label":"指标"}]`。在「候选行」填写 `[{"key":"orders","label":"订单量","unit":"单"},{"key":"sales","label":"销售额","unit":"元"}]`。表格只显示前两列，选中后仍会保存 `unit`。
3. 在「默认选项」中直接点选表格行。开启「允许多选」会把已选对象转成数组，切回单选只保留第一项。若控件提示标识重复，先检查每一行的 `key` 是否唯一。
4. 根据需要调整「允许搜索」「允许清空」和只读设置，点「保存并关闭」。将设计器返回的 Schema 传给 JSONEditor，检查[单选和多选的写入结果](../types/selection.md#表格选择-input-table)。

## 高级设置与表达式

齿轮打开当前字段的高级设置，具体选项由配置类型的描述对象决定。例如数字字段可以设置上下界，按钮组单选可以设置排列方式。表单控件提交值时，设计器会更新 Schema 并调用 `onChange`。「保存并关闭」关闭弹窗，宿主可用独立的保存操作将最新 Schema 写入存储。

「显隐表达式」保存为 `onShow`。编辑器按父节点的 `propertyOrder` 列出同层字段，显示字段标题或 key。当前字段的 `self` 是列表标记，点击插入的是实际 key。以「单位文本」为例，点击「显示单位」插入 `showUnit`，试算输入 `{"showUnit":false}` 可检查关闭时的结果。

选择「公式编辑器」（`input-formula`）后，「默认公式」会列出同层的其他字段。若该字段在 Schema 中已有非空的 [`variables` 目录](./linkage.md#自定义公式变量目录)，「默认公式」优先使用它，「显隐表达式」仍使用含 `self` 的同层目录。两者分别把公式原文保存到 `default` 和 `onShow`，自动生成的变量目录不会写入 Schema。需要根据数据切换控件时，可在 Schema 源码中为字段设置 [`typeOn`](./linkage.md#用-typeon-切换控件)。

## 组件参数与变更回调

| 参数 | 用法 |
| --- | --- |
| `data` | 传入要编辑的 Schema 对象。传 `{}` 可加载包内的起始模板。业务接入时可像上例一样给出明确的根对象和字段顺序。 |
| `onChange(nextSchema)` | 收到修改后的完整 Schema 快照，包含更新后的根级 `lastUpdateTime`。在宿主保存这份快照，或把它传回 `data` 做受控回显。 |
| `jsonView` | 默认关闭，显示可视化设计树。设为 `true` 后显示源码视图。 |
| `jsonViewReadOnly` | 在源码视图中默认只读。设为 `false` 可编辑 JSON。 |
| `element` | 可指定外部 DOM 容器。组件内嵌场景可直接用 JSX。采用独立容器时，宿主应在移除容器前通过 `ReactDOM.unmountComponentAtNode(element)` 卸载。 |

宿主替换 Schema 时，请传入新的对象引用。同一 `id` 或同一 `lastUpdateTime` 下的实际内容变更也能同步。外部传入的 Schema 用于回显，设计器内的编辑通过 `onChange` 通知宿主。宿主更新或移除回调后，后续编辑会使用当前回调。

## 查看与编辑源码

在上面的示例中切换到「编辑源码」，把 `content.properties.title.default` 改成 `上月成交额`，再切回设计树并打开「指标标题」的高级设置，即可查看新的默认值。

源码编辑在停止输入约 250 毫秒或移开焦点时尝试提交。编辑器检查 JSON 是否可解析、根值是否为对象，以及根对象的 `type` 是否为字符串。解析或检查失败时会保留草稿并显示提示。导入已有 Schema 时，还应检查所用配置类型能否识别，以及各层 `propertyOrder` 与 `properties` 是否对应。

## 查询与扩展配置类型

使用公开的 `schemaRegistry` 查询本次应用实际注册的配置类型。设计器的选择器从这里取列表，内置配置类型及其写入格式见[配置类型参考](../types/index.md)。

```ts
import { schemaRegistry } from '@wibetter/json-schema-editor'

const availableTypes = schemaRegistry.getAllTypes()
const direction = schemaRegistry.get('button-group-select')
const directionDefaults = schemaRegistry.getDefaultSchema('button-group-select')
```

`getAllTypes()` 返回配置类型标识，`getAll()` 返回全部描述对象，`has(type)` 检查是否已注册。扩展时，用 `registerSchema(descriptor)` 在首次渲染前登记。需要由插件显式替换同名描述时可传入第二个参数 `true`。维护早期接入时，可将 `typeList` 配置迁移到注册表。

| 描述属性 | 作用 |
| --- | --- |
| `type`、`label` | 分别指定 Schema 保存的配置类型标识和设计器下拉菜单中的名称。 |
| `defaultSchema`、`isContainer` | 指定切换到该配置类型时的起始定义，以及加号是否新增子字段。使用容器能力时，起始定义需包含 `properties` 与 `propertyOrder`。 |
| `propsSchema` | 定义齿轮弹窗里可编辑的属性。每个 key 对应当前字段 Schema 的一个属性。可用 `buildPropsSchema` 合并描述、展示 key、显隐表达式和标题样式。 |
| `renderer` | 可选的设计树渲染函数。普通配置项可使用通用行。 |
| `keyIsFixed`、`typeIsFixed`、`titleIsFixed` | 锁定对应的设计树输入项。 |
| `isFixed`、`hideOperaBtn`、`showAdvanceBtn` | 控制固定配置项的操作、行操作按钮和高级设置入口。 |

要在实例属性面板中使用新类型，请在 JSONEditor 中用相同的 `type` 注册控件。[渐变配色器示例](../advanced/custom-type.md)展示了如何在设计器中设置默认渐变，再用同一个控件调整每张指标卡的配色和角度。

## 使用轻量入口

只需先展示基础设计树时，可通过轻量入口延迟加载源码视图和重型控件。应用的打包器需支持动态 `import()` 和 CSS 导入。

```js
import JSONSchemaEditor, {
  buildPropsSchema,
  registerSchema,
  schemaRegistry,
} from '@wibetter/json-schema-editor/esm/basic.mjs'
```

轻量入口会导入设计器样式。设计器和它的注册方法应从同一个入口导入，使插件与实际挂载的编辑器共享注册表。
