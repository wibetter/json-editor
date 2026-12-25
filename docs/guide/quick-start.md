# 快速开始 · 做一张可编辑的指标卡 {#从组件-schema-到画布组件}

本例将两个编辑器放在同一个 React 页面。上半部分用 SchemaEditor 设计字段，下半部分用 JSONEditor 修改当前卡片，最后用业务组件显示结果。可以直接运行，也可以下载源文件边改边看。

<ManualDemo name="Workbench" title="设计、编辑并保存指标卡" height="960">

![设计树、配置面板、指标卡预览与保存按钮](/images/quick-start/live-update.png)

</ManualDemo>

<span id="验证数据如何流动"></span>

## 先试三次修改

1. **改一张卡片。** 在「编辑当前卡片」中把标题改成「本周成交额」，按回车。卡片立即更新，设计树里的字段名仍是 `title`。
2. **改一类卡片。** 在「设计组件模型」中，将 `amount` 行右侧的标题改为「成交金额」，移开焦点。面板上的标签改变，当前金额仍为 12800。
3. **保存并恢复。** 点「保存设计」，把金额改成 0，再点「重新加载」。金额恢复为保存时的值。展开「查看模型与实例数据」，对照 `model.properties.amount` 和 `values.amount`。

## 通过 npm 安装 {#安装}

本页的指标卡示例会直接使用三个包。在已有 React 项目的根目录执行以下命令。旧项目请先看[升级指南](./migration-v8.md)。

```bash
npm install @wibetter/json-editor @wibetter/json-schema-editor @wibetter/json-utils
```

如果只想使用一项功能，可以按下表选择需要的包。

| 任务 | 安装命令 | 示例 |
| --- | --- | --- |
| 根据 JSON 或 Schema 渲染表单 | `npm install @wibetter/json-editor` | [JSONEditor 配置面板](./json-editor.md) |
| 可视化设计字段和联动规则 | `npm install @wibetter/json-schema-editor` | [SchemaEditor 设计树](./schema-editor.md) |
| 推断 Schema 或补齐默认值，无需 React | `npm install @wibetter/json-utils` | [JSONUtils 转换示例](#接入已有配置) |

两个编辑器支持 React 16.9 起的 16.x、17.x 和 18.x，React 与 ReactDOM 需保持同一版本。本页使用 React 18 的 `createRoot`，尚未安装 React 时可执行 `npm install react@18 react-dom@18`。已有 React 16 或 17 项目可以沿用原来的挂载方式。

构建工具需要支持 JSX、JSON、CSS 和动态 `import()`。直接从包名导入组件，基础样式会自动加载。安装完成后，从[第一步](#第一步-定义模型)开始创建文件。

### 下载示例工程

还没有 React 项目时，可以[下载源码与离线示例](/play/examples.zip)。解压后打开最外层的 `index.html` 即可体验两个编辑器和 36 种配置类型。需要修改源码时，在解压目录执行以下命令。

```bash
cd examples
npm install
npm run dev
```

下载工程使用 React 18 和 AKFun，三个包由 `examples/packages` 工作区提供。工程已包含下面的示例文件。

<span id="_1-定义指标卡组件可以配置什么"></span>

## 第一步，定义模型

把下面的文件保存为 `metric.json`。根对象的 `properties` 定义四个字段，`propertyOrder` 决定显示顺序。`unit.onShow` 读取同层的 `showUnit`。

<<< ../examples/metric.json

<span id="_2-让业务组件消费这些属性"></span><span id="_3-连接设计器、属性面板和画布"></span>

## 第二步，连接设计、编辑和预览

将 `Workbench.jsx` 与 `metric.json` 放在同一目录。模型和实例放在同一个状态对象内，避免切换模型时短暂显示旧值。

<<< ../examples/Workbench.jsx

| 时机 | 如何处理 |
| --- | --- |
| 第一次打开 | `schema2json(model)` 按类型与默认值生成实例数据 |
| 修改模型 | `schema2json(nextModel, previousValues)` 补齐新字段，尽量保留同路径且兼容的已有值 |
| 修改实例 | 用 JSONEditor 返回的完整值更新 `values`，React 重新渲染卡片 |
| 保存或重新加载 | 同时保存并恢复模型和实例。示例使用浏览器本地存储键 `manual:metric-card:v1` |

真实项目通常有多张卡片。模型按类型复用，实例按节点 ID 分开保存。浏览器禁用本地存储时仍能编辑，跨刷新恢复需要应用提供存储服务。

## 第三步，挂载到页面

已有 React 项目可以直接在页面中导入并渲染 `<Workbench />`。需要单独挂载时，在 HTML 中准备 `<div id="root"></div>`，把以下入口保存为 `main.jsx`。

```jsx
import React from 'react'
import { createRoot } from 'react-dom/client'
import Workbench from './Workbench.jsx'

createRoot(document.getElementById('root')).render(<Workbench />)
```

下载工程还引入了 `demo.css`，用于美化示例卡片和按钮。修改入口的导入路径即可按需运行 [Panel.jsx](./json-editor.md)、[Designer.jsx](./schema-editor.md)、[Linkage.jsx](./linkage.md)、[Theme.jsx](./theme.md) 或 [Custom.jsx](../advanced/custom-type.md)。确保导入的组件名与渲染标签一致。部署应用时，参见[部署与故障排查](./performance.md)。

## 使用悬浮按钮切换分组

字段较多时，可以把内容、外观等分成多个一级对象。根节点与一级字段都设为 `object`，每一层都有 `properties` 和 `propertyOrder`。将下面的配置传给 JSONEditor 的 `options`。

```js
// 每个非空的一级对象对应一个标签。此处将按钮放在面板上方。
const options = { viewStyle: 'tabs', tabType: 'floating', tabPosition: 'top', cache: false }
```

`tabPosition` 支持 `top`、`bottom`、`left`、`right`。`tabType` 还可选 `card` 或 `line`。本例的四个字段直接放在根级，适合普通表单。把字段移入分组后，画布读取的路径也要加上对应的分组名。

## 用 JSONUtils 接入已有配置 {#接入已有配置}

如果只需要转换数据，在项目中单独安装 [@wibetter/json-utils](https://www.npmjs.com/package/@wibetter/json-utils) 即可。

```bash
npm install @wibetter/json-utils
```

有模型时用 `schema2json(model, savedValues)` 初始化。只有 JSON 时可以用 `json2schema` 推断基础结构，再补充标题等配置。在前端项目中可直接按名称导入函数。

```js
import { json2schema, schema2json } from '@wibetter/json-utils'

// 从已有数据生成起始模型。手工补充面向用户的字段标题，再合并原始数据。
const saved = { title: '本周订单量', visible: false }
const model = json2schema(saved)
model.properties.title.title = '指标标题'
const values = schema2json(model, saved)
console.log(model.properties.title.type) // 'input'
console.log(values) // { title: '本周订单量', visible: false }
```

在 Node.js 中，将上例的导入语句换成 `const { json2schema, schema2json } = require('@wibetter/json-utils')`，保存为 `card.cjs` 后执行 `node card.cjs`。使用原生 `.mjs` 时，先用 `import jsonUtils from '@wibetter/json-utils'` 导入，再从 `jsonUtils` 解构这两个函数。

下一步，在[设计器里加一行指标说明](./schema.md)，或对照[配置类型](../types/index.md)选择业务控件。
