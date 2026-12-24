# JSONEditor · 渲染组件配置面板

选中画布上的指标卡，右侧出现标题、金额和单位。修改金额后，画布只更新选中的卡片。**JSONEditor** 负责显示这些控件，按字段路径读写数据，提交时将当前实例的完整配置交给应用。

已有字段定义时，直接传入 `schemaData`。需要让产品设计者自行增删字段、调整结构时，用 [SchemaEditor](./schema-editor.md) 生成这份定义。

## 通过 npm 安装

在已有 React 项目中安装 [@wibetter/json-editor](https://www.npmjs.com/package/@wibetter/json-editor)。直接从包名导入组件，基础样式自动加载。

```bash
npm install @wibetter/json-editor
```

如果已经有 JSON 数据，先把下面的代码放入 `App.jsx`。编辑器会推断基础控件。把订单量改为 `42` 后移开焦点，下方 JSON 也会更新。

```jsx
import React, { useState } from 'react'
import JSONEditor from '@wibetter/json-editor'

export default function App() {
  const [values, setValues] = useState({ title: '昨日订单量', count: 36 })
  return (
    <main>
      <JSONEditor jsonData={values} onChange={setValues} options={{ cache: false }} />
      <pre>{JSON.stringify(values, null, 2)}</pre>
    </main>
  )
}
```

## 从一个可运行的面板开始

<ManualDemo name="Panel" title="JSONEditor 配置指标卡并输出实例数据" height="755">

![JSONEditor 配置指标卡并输出实例数据](/images/quick-start/json-editor-panel.png)

</ManualDemo>

1. 把「指标标题」改为「本周订单量」，按回车。卡片和 JSON 中的 `title` 一起变化。
2. 把金额改成 `0`。确认预览能显示零值。将「单位」改为「单」，移开焦点。
3. 关闭「显示单位」。输入框和预览中的单位一起消失，JSON 中仍保留 `"unit": "单"`，重新开启后恢复。

## 完整示例

下面的 `Panel.jsx` 还会从 JSONUtils 导入 `schema2json`，根据字段默认值创建卡片。请在项目中再安装工具包。

```bash
npm install @wibetter/json-utils
```

将 `main.jsx`、`metric.json` 和 `Panel.jsx` 放在同一目录，确保页面含有 `<div id="root"></div>`。以下入口使用 React 18。如果使用[下载的示例工程](/play/examples.zip)，只需替换 `main.jsx` 并按[示例工程说明](./quick-start.md#下载示例工程)启动。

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
