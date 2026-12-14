# 从组件 Schema 到画布组件

这个示例把一个 指标卡组件（React）接入低代码编辑器。组件开发者可以设计「内容」和「外观」两组属性配置，页面搭建者用属性配置面板修改选中节点（指标卡组件），页面运行时（画布区域）用该节点的 props 渲染真实组件。

## 安装

示例使用本仓库 7.0.5 的完整入口。两个编辑器的 React 和 ReactDOM peer 依赖范围均为 `^16.9.0`。在支持 JSX 和 CSS 导入的浏览器项目中安装依赖。

```bash
npm install react@16.14.0 react-dom@16.14.0 @wibetter/json-editor @wibetter/json-schema-editor @wibetter/json-utils
```

以下三个文件放在同一目录。如果已有组件 Schema，只需要运行数据编辑器时，可省去设计器组件及其样式。要查看仓库自带的 Demo，可在仓库根目录运行 `npm ci` 和 `npm run dev:source`。

## 1. 定义指标卡组件可以配置什么

新建 `metric-card-schema.json`。根对象的两个子对象对应属性面板的两个分组。`onShow` 让单位输入框跟随同组开关；边距字段直接声明内边距、外边距和单位。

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

新建 `MetricCard.jsx`。标题样式可以直接交给 React 的 `style`。边距控件返回一个含 `padding`、`margin`、`quantity` 的对象，取其中两个 CSS 值传给卡片容器。组件还支持可选的 `caption`，供下一节在设计器中开放。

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

新建 `App.jsx`。示例将组件 Schema 和一个页面节点一起存入浏览器，便于直接运行。平台已有组件库和页面存储时，可分别保存 `schema` 和 `node`。画布和发布页都可以复用这里的 `CanvasNode`。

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

若项目已有入口，渲染 `<App />` 即可。React 16 项目也可以直接挂到 HTML 的 `<div id="root"></div>`。

```jsx
import React from 'react'
import ReactDOM from 'react-dom'
import App from './App'

ReactDOM.render(<App />, document.getElementById('root'))
```

启动后，组件设计器会把 Schema 的「内容」和「外观」显示为两组可编辑字段。每行都可以调整字段名称、配置类型和标题。

**示例效果图**

![组件设计器展示指标卡的内容和外观配置](/images/quick-start/schema-designer.png)

## 验证数据如何流动

首次打开时，「内容」标签页使用 Schema 的默认值，画布显示「本月成交额」和「12800元」。

**示例效果图**

![指标卡的初始属性面板和画布预览](/images/quick-start/panel-preview.png)

把「指标标题」改成「本周订单量」并移开焦点，再关闭「显示单位」。面板会隐藏「单位文本」，画布同步更新标题，并只显示数值。

**示例效果图**

![修改标题并关闭显示单位后的属性面板和画布预览](/images/quick-start/live-update.png)

| 操作 | 写入位置 | 预期结果 |
| --- | --- | --- |
| 首次打开页面 | `schema2json(metricCardSchema, {})` 生成 `node.props` | 画布显示「本月成交额」和「12800元」。 |
| 修改「指标标题」并移开焦点 | `node.props.content.title` | 画布标题同步变化，组件的默认标题仍是「本月成交额」。 |
| 关闭「显示单位」 | `node.props.content.showUnit` | 面板隐藏「单位文本」，卡片只显示数值；重新开启后恢复单位。 |
| 切到「外观」，调整字号和内边距 | `node.props.style.textStyle`、`node.props.style.paddingMargin` | 标题和卡片布局使用新的样式。 |
| 点击「保存设计」并刷新 | 示例的 `localStorage` 文档 | 设计器读回 Schema，属性面板和画布读回同一份节点配置。 |

设计器的回调返回新 Schema，示例通过 `schema2json(nextSchema, previous.node.props)` 补齐新增字段并尽量保留符合字段数据格式的值。数据编辑器的回调返回完整 JSON，根对象可能带有编辑时间 `lastUpdateTime`。业务组件按自己的 props 契约读取 `content` 和 `style`。外部更新时传入新的对象引用。

## 接入已有配置

已有实例数据时，可用 `json2schema(savedProps)` 推断起始定义，再显式指定单选、公式或富文本等业务控件。只向 JSONEditor 传入 `jsonData` 也会触发推断；显式传入空对象 `schemaData` 会走默认 Schema 初始化流程。

| 集成需求 | 写法 |
| --- | --- |
| 分组与宽屏布局 | JSONEditor 的 `options.viewStyle` 支持 `fold`、`tabs`；`options.wideScreen` 控制宽屏布局。标签展示适用于根对象的各子项都是有字段的配置组。 |
| 选择接口字段 | 显式配置 [`input-table`](../types/selection.md#表格选择-input-table) 的列和候选行。单选保存整行对象，多选保存对象数组。 |
| [主题品牌色](./theme.md) | 用 `options.theme` 设置当前 JSONEditor 的品牌色和主按钮颜色，用 `setBrandColor` 切换全局品牌色。 |
| 查看或编辑源码 | JSONEditor 使用 `options.jsonView`、`options.jsonViewReadOnly`；JSONSchemaEditor 直接接收 `jsonView`、`jsonViewReadOnly`。只开启源码模式时默认只读。 |
| 切换实例 | 用稳定的节点 ID 作为 `editorKey` 隔离实例缓存。示例用 `options.cache: false` 关闭编辑器的会话缓存，通过「保存设计」控制持久化时机。 |
| 按需加载 | 打包器支持动态 `import()` 和 CSS 时，可从两个编辑器各自的 `esm/basic.mjs` 导入。轻量入口引入样式并按需加载重型控件，自定义注册方法也从对应入口导入。 |

下一步可以在设计器里给组件开放可选的说明文字。[设计组件属性](./schema.md)
