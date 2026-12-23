# JSONEditor · 渲染组件配置面板

选中画布上的指标卡，右侧出现标题、金额和单位。修改金额后，画布只更新选中的卡片。**JSONEditor** 负责显示这些控件，按字段路径读写数据，提交时将当前实例的完整配置交给应用。

已有字段定义时，直接传入 `schemaData`。需要让产品设计者自行增删字段、调整结构时，用 [SchemaEditor](./schema-editor.md) 生成这份定义。

## 从一个可运行的面板开始

按[安装说明](./quick-start.md#安装)准备 React 项目。在已有入口中渲染下面的 `App`，或使用文末的挂载代码。示例只需要一个组件文件。

```jsx
import React, { useState } from 'react'
import JSONEditor from '@wibetter/json-editor'
import { schema2json } from '@wibetter/json-utils'
import '@wibetter/json-editor/lib/index.css'

// 同一份模型描述面板的控件和排列顺序。字段名与卡片组件读取的属性一致。
const model = {
  type: 'object', title: '指标卡',
  properties: {
    title: { type: 'input', title: '标题', default: '本月成交额' },
    amount: { type: 'number', title: '金额', minimum: 0, default: 12800 },
    showUnit: { type: 'boolean', title: '显示单位', default: true },
    unit: { type: 'input', title: '单位', default: '元', onShow: 'showUnit' }
  },
  propertyOrder: ['title', 'amount', 'showUnit', 'unit']
}

export default function App() {
  // 只在创建实例时初始化。后续使用完整回调值，避免把已编辑的内容重置为默认值。
  const [values, setValues] = useState(() => schema2json(model))
  return (
    <main>
      <JSONEditor editorKey="metric-1" schemaData={model} jsonData={values}
        options={{ cache: false }} onChange={setValues} />
      {/* 面板表达式负责显隐，业务组件决定最终画布如何显示。 */}
      <article>
        <h2>{values.title}</h2>
        <strong>{values.amount}</strong>{values.showUnit && values.unit}
      </article>
      <pre>{JSON.stringify(values, null, 2)}</pre>
    </main>
  )
}
```

将上面的代码保存为 `App.jsx`。在含有 `<div id="root"></div>` 的页面中用 React 18 挂载。

```jsx
import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'

// 只挂载一次，后续由 React 同步面板、预览和 JSON。
createRoot(document.getElementById('root')).render(<App />)
```

![JSONEditor 渲染指标卡的标题、金额、开关和单位](/images/quick-start/json-editor-panel.png)

1. 修改标题，按回车。检查预览文字和 JSON 中的 `title`。
2. 把金额改成 `0`。零仍然是有效金额。
3. 关闭「显示单位」。单位输入框和卡片上的单位一起隐藏，数据里仍保留 `"unit": "元"`。再次打开开关即可恢复。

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
| `urlBase`、`uploadAction` | 分别为[相对链接](../types/url.md)和[图片](../types/input-image.md)提供业务基址与上传地址 |
| `formulaVariables`、`events`、`components` | 分别提供[公式变量](./linkage.md)、[事件与目标组件](../types/event-action.md)目录 |

## 从一个面板扩展到多个实例

初次载入已有配置时用 `schema2json(model, savedValues)` 补齐缺失字段。每个节点分别保存自己的值，切换选择时一起替换 `jsonData` 和 `editorKey`。若标题已经在 JSON 中变化而画布没变，先检查组件读取的路径，再检查更新回调指向的节点 ID。

下一步可按[配置类型](../types/index.md)添加样式或数据源，或查看[设计器、面板与画布完整示例](./quick-start.md)。
