# JSONEditor

`@wibetter/json-editor` 根据字段定义（Schema）生成 React 表单。用户在表单中修改配置，应用通过 `onChange` 拿到完整的 JSON，可以直接更新图表、预览卡片或保存页面设置。

- 支持从已有 JSON 推断基础控件，也可以用 Schema 指定字段标题、顺序和联动规则。
- 内置 36 种配置类型，支持嵌套对象、数组排序、源码编辑和自定义控件。
- 使用 TypeScript、React、MobX 和 Ant Design，支持按实例设置主题和暗黑模式。

## 文档

[在线文档](https://json-editor-docs.netlify.app/) · [JSONEditor 参数](https://json-editor-docs.netlify.app/guide/json-editor.html) · [配置类型与示例](https://json-editor-docs.netlify.app/types/) · [升级指南](https://json-editor-docs.netlify.app/guide/migration-v8.html)

## Playground 体验

在[在线 Demo](https://wibetter.github.io/json-editor/online-demo/8.x/index.html) 中选择 JSONEditor，修改图表配置并观察预览。也可以打开[指标卡示例](https://json-editor-docs.netlify.app/guide/json-editor.html)，关闭「显示单位」，对照表单、卡片和下方的 JSON。

<img src="../../docs/public/images/quick-start/json-editor-panel.png" width="380" alt="指标卡的配置表单、成交额预览和对应的 JSON 数据">

## 通过 npm 安装

在 React 项目根目录安装 [@wibetter/json-editor](https://www.npmjs.com/package/@wibetter/json-editor)。下方示例只需要这个包和 React 环境。

```bash
npm install @wibetter/json-editor
```

示例使用 React 18，尚未安装时可执行 `npm install react@18 react-dom@18`。已有应用请保持 React 与 ReactDOM 版本一致。编辑器支持 React 16.9 起的 16.x、17.x 和 18.x，其中 16.9 和 16.10 可能不满足间接依赖 `rc-dropdown` 的版本要求。

从 8.1 起，直接从包名导入组件和注册方法，入口自动引入基础样式。构建工具需要支持 CSS 和动态 `import()`。部署时请保留异步脚本和样式，详见[部署与故障排查](https://json-editor-docs.netlify.app/guide/performance.html)。

## 运行项目

把以下代码放入 React 项目的 `App.jsx`，按项目原有方式启动。也可以[下载示例工程](https://json-editor-docs.netlify.app/play/examples.zip)，用以下代码替换 `examples/Workbench.jsx`，在 `examples` 目录执行 `npm install` 和 `npm run dev`。

```jsx
import React, { useState } from 'react'
import JSONEditor from '@wibetter/json-editor'

const schema = {
  type: 'object',
  title: '指标卡',
  propertyOrder: ['title', 'amount', 'showUnit', 'unit'],
  properties: {
    title: { type: 'input', title: '指标标题' },
    amount: { type: 'number', title: '金额', minimum: 0, maximum: 1000000 },
    showUnit: { type: 'boolean', title: '显示单位' },
    unit: { type: 'input', title: '单位', onShow: 'showUnit' },
  },
}

export default function App() {
  const [values, setValues] = useState({
    title: '本月成交额', amount: 12800, showUnit: true, unit: '元',
  })

  return (
    <main>
      <JSONEditor
        schemaData={schema}
        jsonData={values}
        options={{ cache: false }}
        onChange={setValues}
      />
      <h3>{values.title}</h3>
      <strong>{values.amount}</strong> {values.showUnit && values.unit}
      <pre>{JSON.stringify(values, null, 2)}</pre>
    </main>
  )
}
```

将金额改成 `0`，移开焦点，预览和 JSON 都会显示零值。关闭「显示单位」时，`onShow` 隐藏输入框，预览用同一个开关隐藏单位。数据里仍保留 `"unit": "元"`。

## 项目介绍

### 表单与数据

| 参数 | 用法 |
| --- | --- |
| `schemaData` | 传入手写或由 [SchemaEditor](../json-schema-editor/README.md) 生成的字段定义。省略时从 `jsonData` 推断基础结构 |
| `jsonData` | 当前实例的值。打开已有配置时可用 [schema2json](../json-utils/README.md) 补齐新字段 |
| `onChange` | 每次提交修改后接收完整的当前值。将它写回应用状态，按业务需要保存 |
| `editorKey` | 标识正在编辑的文档。切换卡片时同时替换该值和 `jsonData` |
| `options` | 设置布局、源码视图、主题、缓存和事件目录 |
| `element` | 可选的外部 DOM 容器。移除容器前先卸载编辑器组件 |

### 常用设置

| 想实现的效果 | 如何设置 |
| --- | --- |
| 切换分组布局 | `options.viewStyle` 默认为 `'fold'`。根节点下都是对象分组时，可用 `'tabs'` 展示标签页 |
| 设置[主题与暗黑模式](https://json-editor-docs.netlify.app/guide/theme.html) | 用 `options.theme` 设置主题色，用 `options.darkMode` 切换明暗模式 |
| 查看或编辑源码 | 将 `options.jsonView` 设为 `true` 可查看 JSON，再将 `options.jsonViewReadOnly` 设为 `false` 可编辑。包含只读字段的容器仍受保护 |
| 区分会话草稿 | 启用缓存时，`editorKey` 会直接用作 `sessionStorage` 的键。用 `options.documentVersion` 区分版本。保存成功后可调用 `clearEditorCache(editorKey)` 清理该键下所有版本的缓存 |

### 字段公式

`onShow` 决定字段是否显示，`typeOn` 可以在单行文本和多行文本等控件间切换。`input-formula` 保存公式原文。需要计算金额等派生值时，从 `@wibetter/json-editor` 导入 `evalExpression`，由应用计算并回写结果。参见[属性配置联动](https://json-editor-docs.netlify.app/guide/linkage.html)。

公式由 Acorn 解析，支持字段读取、算术、比较、逻辑、三元表达式和面板中的大写函数。每次填写一条表达式，乘方使用 `**`。可用函数和错误处理见[公式语法](https://json-editor-docs.netlify.app/guide/linkage.html#syntax)。

```js
import { evalExpression } from '@wibetter/json-editor'

const rule = 'count >= 3 ? ROUND(price * count * 0.9, 2) : price * count'
evalExpression(rule, { price: 80, count: 3 }) // 216
```

### 自定义样式

JSONEditor 自动应用 Schema 中的 `style`、`titleStyle` 和 `contentStyle`，分别控制字段、标题和内容区。可在 SchemaEditor 的高级设置里直接填写 CSS。示例见[设置字段样式](https://json-editor-docs.netlify.app/guide/schema.html#field-styles)。

在模型的 `properties` 中加入下面的字段，并把 `wrapperCustomStyle` 加入同层 `propertyOrder`。可以直接输入 CSS 或放大编辑，`readOnly: true` 时仍可放大查看。

```json
{
  "wrapperCustomStyle": {
    "type": "css-code",
    "title": "自定义样式",
    "default": { "root": { "padding": "16px" }, ".title": { "color": "#2451aa" } },
    "placeholder": "输入卡片和标题样式"
  }
}
```

解析成功时 `onChange` 返回完整 JSON。应用可从 `values.wrapperCustomStyle.root?.padding` 读取卡片内边距，从 `values.wrapperCustomStyle['.title']?.color` 读取标题颜色。语法错误时保留上次有效值，清空后写入 `{}`。参见[自定义样式示例](https://json-editor-docs.netlify.app/types/css-code.html)。

### 扩展控件与事件

调用 `registerRenderer({ type, component })` 注册业务控件。如果还需要在设计器中选择该控件，请用相同的 `type` 注册字段定义。参见[自定义配置类型](https://json-editor-docs.netlify.app/advanced/custom-type.html)。

`event-action` 负责编辑事件与动作规则。可通过 `registerEventAction` 扩展动作目录，由业务应用执行保存后的规则。参见[组件事件与动作](https://json-editor-docs.netlify.app/advanced/component-events.html)。

## 参与贡献

欢迎提交 [Issue](https://github.com/wibetter/json-editor/issues) 或 [Pull Request](https://github.com/wibetter/json-editor/pulls)。反馈表单问题时，请附上能复现问题的最小 Schema、输入数据和预期输出。
