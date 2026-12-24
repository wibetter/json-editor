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

## 安装

[下载源码与离线示例](/play/examples.zip)。解压后打开 `index.html` 可以直接试用两个编辑器和 35 种配置类型。需要修改代码时，在解压目录执行以下命令。

```bash
# 进入包含 package.json 的示例项目，安装 React 和编辑器依赖后启动 Vite。
cd examples
npm install
npm run dev
```

示例使用 React 18 和 Vite。下载包的 `examples/packages` 下带有与本站一致的三个工作区包，安装时从本地读取。两个编辑器都包含常规入口和[轻量入口](#两个编辑器一起使用轻量版)。其余依赖通过 npm 下载。

**已有 React 项目**可以在示例项目中将三个包分别打包，然后一起安装到自己的项目中。项目需支持 JSX、JSON 和 CSS 导入，React 与 ReactDOM 使用相同版本。旧项目请先看[升级指南](./migration-v8.md)。

```bash
# 在解压后的 examples 目录执行，得到三个 tgz 文件。
npm pack --workspaces
```

```bash
# 把生成的三个 tgz 复制到自己的项目根目录，在项目根目录一起安装。
npm install ./wibetter-json-utils-8.0.0.tgz ./wibetter-json-editor-8.0.0.tgz ./wibetter-json-schema-editor-8.0.0.tgz
```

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

页面需要一个 `<div id="root"></div>`。下载包中的 `index.html` 已包含这个节点。示例工程还包含用于卡片和按钮的 `demo.css`。使用自己的画布时可去掉这条样式导入。把以下入口保存为 `main.jsx`，运行后按本页开头的步骤检查结果。

<<< ../examples/main.jsx

在下载项目里，修改入口的导入路径即可按需运行 [Panel.jsx](./json-editor.md)、[Designer.jsx](./schema-editor.md)、[Linkage.jsx](./linkage.md)、[Theme.jsx](./theme.md) 或 [Custom.jsx](../advanced/custom-type.md)。保留默认导入名和渲染标签一致。

## 两个编辑器一起使用轻量版

如果用户通常只编辑标题、金额等基础字段，偶尔才查看源码或使用复杂控件，可以让这些功能在首次显示时加载。将 `Workbench.jsx` 中两个编辑器的导入和两行 `lib/index.css` 导入替换为下面两行。保留 React、`schema2json`、`metric.json` 和原有 JSX。

```js
import SchemaEditor from '@wibetter/json-schema-editor/esm/basic.mjs'
import JSONEditor from '@wibetter/json-editor/esm/basic.mjs'
```

两个轻量入口会自动引入基础样式。使用支持 ES 模块、动态 `import()` 和 CSS 导入的打包器，部署时一起发布构建输出的异步文件。若项目提示找不到 `esm/basic.mjs`，请检查安装包是否包含 `esm/` 目录，或使用本页提供的示例工程。

| 想观察的加载时机 | 交互示例 | 下载包中的源码 |
| --- | --- | --- |
| 开启「自定义颜色」后显示取色器 | [JSONEditor 轻量版](./json-editor.md#使用轻量入口) | `BasicPanel.jsx` |
| 从设计树切换到只读源码 | [JSONSchemaEditor 轻量版](./schema-editor.md#使用轻量入口) | `BasicDesigner.jsx` |

点示例上方的「在新窗口打开」，在浏览器开发者工具的「网络」面板筛选 JS，刷新后再执行表格中的操作。对比操作前后的请求，就能看到哪些模块推迟到了首次使用时加载。下载包中可双击打开的离线预览合并了脚本，适合试用交互。要观察分块请求，请使用在线示例或运行示例工程的生产构建。

## 使用悬浮按钮切换分组

字段较多时，可以把内容、外观等分成多个一级对象。根节点与一级字段都设为 `object`，每一层都有 `properties` 和 `propertyOrder`。将下面的配置传给 JSONEditor 的 `options`。

```js
// 每个非空的一级对象对应一个标签。此处将按钮放在面板上方。
const options = { viewStyle: 'tabs', tabType: 'floating', tabPosition: 'top', cache: false }
```

`tabPosition` 支持 `top`、`bottom`、`left`、`right`。`tabType` 还可选 `card` 或 `line`。本例的四个字段直接放在根级，适合普通表单。把字段移入分组后，画布读取的路径也要加上对应的分组名。

## 接入已有配置

有模型时用 `schema2json(model, savedValues)` 初始化。只有 JSON 时可省略 `schemaData` 让面板推断基础类型，也可以先推断再手动调整控件。

```js
import { json2schema, schema2json } from '@wibetter/json-utils'

// 从已有数据生成起始模型。手工补充面向用户的字段标题，再合并原始数据。
const saved = { title: '本周订单量', visible: false }
const model = json2schema(saved)
model.properties.title.title = '指标标题'
const values = schema2json(model, saved)
```

下一步，在[设计器里加一行指标说明](./schema.md)，或对照[配置类型](../types/index.md)选择业务控件。
