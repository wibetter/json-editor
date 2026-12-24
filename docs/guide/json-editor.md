# JSONEditor · 渲染组件配置面板

选中画布上的指标卡，右侧出现标题、金额和单位。修改金额后，画布只更新选中的卡片。**JSONEditor** 负责显示这些控件，按字段路径读写数据，提交时将当前实例的完整配置交给应用。

已有字段定义时，直接传入 `schemaData`。需要让产品设计者自行增删字段、调整结构时，用 [SchemaEditor](./schema-editor.md) 生成这份定义。希望在用户展开字段后再加载取色器、富文本等控件，可直接看[轻量版示例](#使用轻量入口)。

## 从一个可运行的面板开始

<ManualDemo name="Panel" title="JSONEditor 配置指标卡并输出实例数据" height="755">

![JSONEditor 配置指标卡并输出实例数据](/images/quick-start/json-editor-panel.png)

</ManualDemo>

1. 把「指标标题」改为「本周订单量」，按回车。卡片和 JSON 中的 `title` 一起变化。
2. 把金额改成 `0`。确认预览能显示零值。将「单位」改为「单」，移开焦点。
3. 关闭「显示单位」。输入框和预览中的单位一起消失，JSON 中仍保留 `"unit": "单"`，重新开启后恢复。

## 完整示例

在[下载的示例工程](/play/examples.zip)中把 `main.jsx` 替换为以下入口，按[安装说明](./quick-start.md#安装)启动。手动创建项目时，将本页的三个文件放在同一目录，确保页面含有 `<div id="root"></div>`。

```jsx
import React from 'react'
import { createRoot } from 'react-dom/client'
import Panel from './Panel.jsx'

// 将示例组件挂载到页面准备好的容器中。
createRoot(document.getElementById('root')).render(<Panel />)
```

### metric.json

<<< ../examples/metric.json

### Panel.jsx

<<< ../examples/Panel.jsx

`schema2json` 在首次创建卡片时读取默认值。后续修改由 `onChange` 通知 React 更新实例。业务组件从同一份 `values` 读取标题与金额，无需重新解析表单或读取 DOM。

## 轻量版用法与示例 {#使用轻量入口}

如果首屏只展示标题、数字和开关，可以用轻量版将复杂控件的 JavaScript 推迟到首次显示时加载。在上面的 `Panel.jsx` 中替换编辑器导入，删除单独引入 `@wibetter/json-editor/lib/index.css` 的那一行。轻量入口会引入基础样式，`schemaData`、`jsonData` 和 `onChange` 的用法保持不变。

```js
import JSONEditor from '@wibetter/json-editor/esm/basic.mjs'
```

### 打开开关再加载取色器

<ManualDemo basic name="BasicPanel" title="JSONEditor 轻量版按需显示指标颜色" height="510">

![打开自定义颜色后出现指标颜色字段，下方显示当前 JSON](/images/quick-start/basic-panel.png)

</ManualDemo>

1. 点「运行示例」。初始时 `useColor` 为 `false`，面板只显示标题和开关。虽然 JSON 中已有默认颜色，取色器还没有加载。
2. 开启「自定义颜色」。`onShow` 条件成立，面板首次显示「指标颜色」时加载颜色控件。点开色板选一种颜色，按 Esc 收起色板，检查下方的 `color` 值。
3. 关闭再打开开关。隐藏字段会保留已选的颜色，同一页面内也可以复用已加载的模块。

在[下载的示例工程](/play/examples.zip)中，将 `main.jsx` 里的 `'./Workbench.jsx'` 换成 `'./BasicPanel.jsx'`，保留默认导入名，按[安装说明](./quick-start.md#安装)启动。

<<< ../examples/BasicPanel.jsx

轻量版还会按需加载富文本、JSON、代码、HTML、公式、事件动作面板和源码视图。**首屏已经显示的控件会立即开始加载**。加载期间会显示骨架屏，失败时对应位置会提示刷新重试。

使用自定义控件时，`registerRenderer` 等扩展方法也要从 `@wibetter/json-editor/esm/basic.mjs` 导入，确保注册和渲染使用同一个注册表。与设计器一起接入时，见[两个编辑器一起使用轻量版](./quick-start.md#两个编辑器一起使用轻量版)。

## 组件参数

| 属性 | 类型 | 如何使用 |
| --- | --- | --- |
| `schemaData` | Schema 对象 | 定义类型、分组、默认值和联动。只传数据时可推断基础结构，业务控件建议显式指定 |
| `jsonData` | 与根类型一致的值 | 当前实例已保存的数据。对象、数组和单个字段都可作为根 |
| `onChange` | 函数 | 接收提交后的完整值。把它写回当前节点，其他节点保持原值 |
| `editorKey` | 字符串 | 多个文档使用不同且稳定的标识，例如页面 ID 加节点 ID。切换文档时同步切换此值 |
| `options` | 对象 | 管理下表中的布局、主题、缓存和业务目录 |
| `element` | DOM 容器 | 需要将编辑器渲染到指定容器时传入 |

## 常用 options

| 选项 | 设置与用途 |
| --- | --- |
| `viewStyle` | 默认折叠布局 `fold`。多个对象分组可改用 `tabs` |
| `tabPosition`、`tabType` | 控制分组位置和标签样式，参见[悬浮标签](./quick-start.md#使用悬浮按钮切换分组) |
| `wideScreen` | 宽容器可设为 `true`，侧栏通常保留默认布局 |
| `jsonView`、`jsonViewReadOnly` | 切换整个配置的源码视图，编辑时显式设后者为 `false`。受保护字段仍受只读限制 |
| `cache`、`documentVersion` | 演示用 `cache: false`。启用会话缓存时可用数字版本区分新旧数据，应用仍负责持久化 |
| `theme`、`darkMode` | [实例品牌色和暗黑模式](./theme.md) |
| `uploadAction`、`uploadMethod`、`uploadAccept` | 提供[图片上传](../types/input-image.md)的公共接口、请求方法和文件类型 |
| `GlobalOptions` | 为支持自动补全的字段提供共享候选项，字段级选项优先 |
| `formulaVariables` | 多个[公式字段](./linkage.md)共用的变量目录 |
| `events`、`components`、`cmpActions`、`variables` | 提供[事件、目标组件、扩展动作与变量](../advanced/component-events.md)目录 |

## 从一个面板扩展到多个实例

初次载入已有配置时用 `schema2json(model, savedValues)` 补齐缺失字段。每个节点分别保存自己的值，切换选择时一起替换 `jsonData` 和 `editorKey`。若标题已经在 JSON 中变化而画布没变，先检查组件读取的路径，再检查更新回调指向的节点 ID。

下一步可按[配置类型](../types/index.md)添加样式或数据源，或查看[设计器、面板与画布完整示例](./quick-start.md)。
