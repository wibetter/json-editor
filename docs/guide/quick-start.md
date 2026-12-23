# 从组件 Schema 到画布组件

做一张可以修改的指标卡。运行后，画布显示「本月成交额 12800元」。把标题改成「本周订单量」，再关闭「显示单位」，你会看到卡片上的标题和单位跟着变化。

示例用 **SchemaEditor** 定义哪些属性可以改，用 **JSONEditor** 编辑当前卡片的值，最后把这些值传给 **MetricCard** 渲染。只想试一个控件时，可直接用[配置类型参考里的最小示例](../types/index.md)。

## 安装

从旧版本升级前，请先核对[已移除的接口和数据格式](./migration-v8.md#current-breaking-changes)。

准备一个能导入 JSX、JSON 和 CSS 的浏览器项目。下面使用两个编辑器的完整入口。当前分支的两个编辑器与应用共用 React 和 ReactDOM，支持 `^16.9.0 || ^17.0.0 || ^18.0.0`。已有兼容版本时，保留当前的 React 和 ReactDOM，只安装三个 `@wibetter` 包即可。

```bash
npm install react@18 react-dom@18 @wibetter/json-editor @wibetter/json-schema-editor @wibetter/json-utils
```

上例适用于包含本次变更的版本。npm 7.0.5 仍依赖 React 16，使用新入口前请确认安装版本。React 与 ReactDOM 请使用相同版本。Ant Design 间接依赖的 `rc-dropdown@4.2.1` 要求 React 16.11 及以上。React 16.9 和 16.10 可能有 peer 警告，启用严格 peer 检查时请使用 16.11 及以上版本。

把下面三个文件放在同一目录。先创建 `metric-card-schema.json` 和 `MetricCard.jsx`，最后用 `App.jsx` 把它们连起来。若要直接运行仓库自带的演示，在仓库根目录执行 `npm ci`，然后执行 `npm run dev:source`。

## 1. 定义指标卡组件可以配置什么

**新建 `metric-card-schema.json`。** 先看 `content` 分组。`properties` 里的键决定保存数据的路径，`title` 是用户看到的标签，`default` 给新卡片提供初始值。把 `showUnit` 放在 `unit` 前面，用户就可以先决定要不要显示单位，再填写单位文本。

`style` 分组提供标题样式和边距。两个分组均有自己的 `propertyOrder`，后面可以把它们显示成两个标签页。

```json
{
  "type": "object",
  "properties": {
    "content": {
      "type": "object",
      "title": "内容",
      "properties": {
        "title": {"type": "input", "title": "指标标题", "default": "本月成交额"},
        "value": {"type": "number", "title": "指标数值", "default": 12800},
        "showUnit": {"type": "boolean", "title": "显示单位", "default": true},
        "unit": {"type": "input", "title": "单位文本", "default": "元", "onShow": "showUnit"}
      },
      "propertyOrder": ["title", "value", "showUnit", "unit"]
    },
    "style": {
      "type": "object",
      "title": "外观",
      "properties": {
        "textStyle": {
          "type": "text-style",
          "title": "标题样式",
          "fields": ["fontSize", "fontWeight", "color"]
        },
        "paddingMargin": {
          "type": "padding-margin",
          "title": "边距",
          "properties": {
            "margin": {"type": "input", "title": "外边距", "default": "0"},
            "padding": {"type": "input", "title": "内边距", "default": "0"},
            "quantity": {
              "type": "select",
              "title": "单位",
              "default": "px",
              "options": [
                {"label": "px", "value": "px"},
                {"label": "rem", "value": "rem"},
                {"label": "em", "value": "em"},
                {"label": "%", "value": "%"}
              ]
            }
          },
          "propertyOrder": ["margin", "padding", "quantity"]
        }
      },
      "propertyOrder": ["textStyle", "paddingMargin"]
    }
  },
  "propertyOrder": ["content", "style"]
}
```

## 2. 让业务组件消费这些属性

**新建 `MetricCard.jsx`。** 卡片接收 `content` 和 `style` 两个对象。读取开关 `showUnit` 决定是否显示单位，把 `textStyle` 直接传给标题，再把 `paddingMargin` 中的两个 CSS 值传给外层容器。先保留 `caption`，下一篇会用它[添加指标说明](./schema.md)。

```jsx
import React from 'react'

export default function MetricCard({ content = {}, style = {} }) {
  const { title, value, showUnit, unit, caption } = content
  const { padding, margin } = style.paddingMargin || {}

  return (
    <article style={{ padding, margin }}>
      <h3 style={style.textStyle}>{title}</h3>
      <p><strong>{value}</strong>{showUnit && unit}</p>
      {caption && <small>{caption}</small>}
    </article>
  )
}
```

## 3. 连接设计器、属性面板和画布

**新建 `App.jsx`。** 组件定义保存在 `schema`，选中节点的值保存在 `node.props`。先看两个回调各自更新了哪份数据。

| 回调 | 什么时候触发 | 应用如何更新 |
| --- | --- | --- |
| `updateSchema(nextSchema)` | 在设计树里增删字段或修改设置 | 保存新定义，用 `schema2json` 按新结构整理已有值。 |
| `updateProps(nextProps)` | 在属性面板里改标题、单位或样式 | 替换当前节点的 `props`，保留节点 ID 和组件标识。 |

下例用浏览器的 `localStorage` 演示保存和重新打开。已有存储服务时，可分别保存组件定义和页面节点。

```jsx
import React, { useState } from 'react'
import JSONSchemaEditor from '@wibetter/json-schema-editor'
import JSONEditor from '@wibetter/json-editor'
import { schema2json } from '@wibetter/json-utils'
import '@wibetter/json-schema-editor/lib/index.css'
import '@wibetter/json-editor/lib/index.css'
import MetricCard from './MetricCard'
import metricCardSchema from './metric-card-schema.json'

const components = { MetricCard }
const storageKey = 'json-editor:metric-card-example'

function createDocument() {
  const saved = localStorage.getItem(storageKey)
  if (saved) return JSON.parse(saved)
  return {
    schema: metricCardSchema,
    node: { id: 'metric-1', component: 'MetricCard', props: schema2json(metricCardSchema, {}) },
  }
}

function CanvasNode({ node }) {
  const Component = components[node.component]
  return Component ? <Component {...node.props} /> : <p>未知组件：{node.component}</p>
}

export default function App() {
  const [{ schema, node }, setDocument] = useState(createDocument)

  function updateSchema(nextSchema) {
    setDocument(previous => ({
      schema: nextSchema,
      node: { ...previous.node, props: schema2json(nextSchema, previous.node.props) },
    }))
  }

  function updateProps(nextProps) {
    setDocument(previous => ({
      ...previous, node: { ...previous.node, props: nextProps },
    }))
  }

  return (
    <main>
      <h2>组件设计器</h2>
      <JSONSchemaEditor data={schema} onChange={updateSchema} />
      <h2>选中节点的属性</h2>
      <JSONEditor editorKey={node.id} schemaData={schema} jsonData={node.props}
        options={{ viewStyle: 'tabs', tabPosition: 'top', cache: false }} onChange={updateProps} />
      <h2>画布预览</h2>
      <CanvasNode node={node} />
      <button onClick={() => localStorage.setItem(storageKey, JSON.stringify({ schema, node }))}>
        保存设计
      </button>
    </main>
  )
}
```

在应用入口渲染 `<App />`。如果项目还没有挂载代码，可以在 HTML 中准备 `<div id="root"></div>`，在同目录的入口文件中加入下面的代码。

```jsx
import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

createRoot(document.getElementById('root')).render(<App />)
```

使用 React 16 或 17 时，从 `react-dom` 导入 `ReactDOM`，改用 `ReactDOM.render(<App />, document.getElementById('root'))`。

启动项目。页面从上到下依次是「组件设计器」「选中节点的属性」「画布预览」。先在设计器里找到「内容」和「外观」两组，接下来的操作在第二块区域完成。

![组件设计器展示指标卡的内容和外观配置](/images/quick-start/schema-designer.png)

## 验证数据如何流动

先看「内容」标签页。首次打开时，`schema2json` 会用默认值生成节点数据，画布显示「本月成交额」和「12800元」。如果你之前点过「保存设计」，页面会优先读取那次保存的内容。

![指标卡的初始属性面板和画布预览](/images/quick-start/panel-preview.png)

把「指标标题」改成「本周订单量」，按回车或点击输入框外部，再关闭「显示单位」。面板会隐藏「单位文本」，画布显示新标题和数字 `12800`。重新打开开关，原先的「元」还在。

![修改标题并关闭显示单位后的属性面板和画布预览](/images/quick-start/live-update.png)

| 再试一次 | 检查的数据 | 预期结果 |
| --- | --- | --- |
| 改「指标标题」后移开焦点 | `node.props.content.title` | 只有当前指标卡的标题变化，字段的默认标题保持原值。 |
| 关闭「显示单位」 | `node.props.content.showUnit` | 值变为 `false`，`node.props.content.unit` 仍是 `"元"`。 |
| 切到「外观」调整字号和内边距 | `node.props.style.textStyle` 和 `node.props.style.paddingMargin` | 标题和卡片留白随之变化。 |
| 点「保存设计」，刷新同一页面 | `localStorage` 中的 `json-editor:metric-card-example` | 设计树、属性面板、画布恢复为保存时的内容。 |

::: tip 改了字段却没看到预期结果
先在 `updateProps` 里查看 `nextProps`。普通文本框要在回车或失焦后才提交。回调已有新值时，核对卡片读取的字段路径。若只改了设计器中的默认值，已有实例通常会继续使用原值。根对象可能还包含编辑时间 `lastUpdateTime`，示例只读取 `content` 和 `style`。
:::

## 使用悬浮按钮切换分组

把上例中 JSONEditor 的 `options` 改成下面的配置。「内容」和「外观」会显示在同一条圆角底栏中，选中项以浮起的按钮高亮，文字跟随主题色。

```jsx
<JSONEditor
  editorKey={node.id}
  schemaData={schema}
  jsonData={node.props}
  options={{ viewStyle: 'tabs', tabType: 'floating', tabPosition: 'top', cache: false }}
  onChange={updateProps}
/>
```

- `tabPosition` 可选 `'top'`（上）、`'bottom'`（下）、`'left'`（左）和 `'right'`（右）。悬浮按钮默认在上方，左右布局时按钮纵向排列。
- 将 `tabType` 改为 `'card'` 使用卡片，改为 `'line'` 或省略则使用线条。省略 `viewStyle` 仍显示折叠面板。
- 标签页适用于分组 Schema。根节点和每个一级字段都要是 `object`，并声明 `properties` 和 `propertyOrder`。空分组不会显示标签，普通字段直接放在根节点时仍显示普通表单。

## 接入已有配置

**已有 Schema** 时，直接传入 `schemaData={schema}` 和 `jsonData={savedProps}`。切换节点时更新 `editorKey`，并传入新对象。若只需要编辑实例，保留 JSONEditor、`updateProps` 和画布即可。

**只有实例数据** 时，可省略 `schemaData`，由 JSONEditor 推断控件。也可以先生成一份定义，再手动调整单选、富文本等需要业务判断的类型。给 `schemaData` 显式传入空对象 `{}` 会进入默认初始化流程，想自动推断时请省略这个参数。

```js
import { json2schema, schema2json } from '@wibetter/json-utils'

const savedProps = { title: '本周订单量', visible: false }
const schema = json2schema(savedProps)
schema.properties.title.title = '指标标题'
const props = schema2json(schema, savedProps)
// props.visible 仍是 false
```

| 需要调整的行为 | 设置位置 |
| --- | --- |
| 按组折叠或切换标签 | `options.viewStyle` 默认为 `'fold'`。使用 `'tabs'` 时，把根对象的每个子项配置成包含字段的分组，并为各组填写 `properties` 和 `propertyOrder`。宽屏布局用 `options.wideScreen`。 |
| 对照多列选择接口字段 | 使用[表格选择](../types/selection.md#表格选择-input-table)。单选保存整行对象，多选保存对象数组。 |
| 调整面板配色 | 用 `options.theme` 设置品牌色，用 `options.darkMode` 切换明暗。见[主题色与暗黑模式](./theme.md)。 |
| 查看或编辑源码 | 数据面板使用 `options.jsonView` 和 `options.jsonViewReadOnly`。设计器使用顶层属性 `jsonView` 和 `jsonViewReadOnly`。两者开启源码视图时都默认只读。 |
| 切换选中节点 | 把稳定的节点 ID 传给 `editorKey`，让每个节点拥有独立的编辑状态。示例关闭了会话缓存，刷新时只恢复手动保存的内容。 |
| 按需加载 | 支持动态 `import()` 和 CSS 的项目可选择各自包的 [`esm/basic.mjs` 入口](./schema-editor.md#使用轻量入口)。 |

接下来可以[用设计器添加「指标说明」](./schema.md)，再[用表达式控制它何时显示](./linkage.md#用-typeon-切换控件)。
