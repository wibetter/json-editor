# SchemaEditor

`@wibetter/json-schema-editor` 是一个 React 可视化表单设计器。你可以在设计树中选择控件、编排字段、设置默认值，再把生成的 Schema 交给 [JSONEditor](../json-editor/README.md) 渲染成属性面板。

- 支持 36 种内置配置类型，可拖拽排序、复制字段、嵌套对象和数组。
- 可以为字段设置候选项、取值范围和显隐条件，也可以锁定已发布的字段结构。
- 使用 TypeScript、React、MobX 和 Ant Design，支持源码视图和自定义字段类型。

## 文档

[在线文档](https://json-editor-docs.netlify.app/) · [设计器指南](https://json-editor-docs.netlify.app/guide/schema-editor.html) · [字段配置与数据结构](https://json-editor-docs.netlify.app/guide/schema.html) · [配置类型](https://json-editor-docs.netlify.app/types/)

## Playground 体验

打开[在线 Demo](https://wibetter.github.io/json-editor/online-demo/8.x/index.html) 的双栏编辑，在 SchemaEditor 中修改一个字段的标题，观察 JSONEditor 中对应的标签。再拖动这一行，看看面板里的顺序如何变化。

<img src="../../docs/public/images/quick-start/schema-designer.png" width="720" alt="指标卡的设计树，每行包含字段名、控件类型、标题和操作按钮">

## 通过 npm 安装

在 React 项目根目录安装 [@wibetter/json-schema-editor](https://www.npmjs.com/package/@wibetter/json-schema-editor)。设计器内部使用的 JSONEditor 和 JSONUtils 会随依赖自动安装。

```bash
npm install @wibetter/json-schema-editor
```

示例使用 React 18，尚未安装时可执行 `npm install react@18 react-dom@18`。已有应用请保持 React 与 ReactDOM 版本一致。设计器支持 React 16.9 起的 16.x、17.x 和 18.x，其中 16.9 和 16.10 可能不满足间接依赖 `rc-dropdown` 的版本要求。

从 8.1 起，通过包名导入设计器和注册方法，基础样式自动加载。请确保构建工具支持 CSS 和动态 `import()`，部署时保留[异步脚本和样式](https://json-editor-docs.netlify.app/guide/performance.html)。

## 运行项目

把以下代码放入 React 项目的 `App.jsx`，按项目原有方式启动。也可以[下载示例工程](https://json-editor-docs.netlify.app/play/examples.zip)，用以下代码替换 `examples/Workbench.jsx`，在 `examples` 目录执行 `npm install` 和 `npm run dev`。

```jsx
import React, { useState } from 'react'
import SchemaEditor from '@wibetter/json-schema-editor'

const initialSchema = {
  type: 'object',
  title: '指标卡',
  propertyOrder: ['title', 'amount'],
  properties: {
    title: { type: 'input', title: '指标标题', default: '本月成交额' },
    amount: { type: 'number', title: '金额', default: 12800, minimum: 0, maximum: 1000000 },
  },
}

export default function App() {
  const [schema, setSchema] = useState(initialSchema)

  return (
    <main>
      <SchemaEditor data={schema} onChange={setSchema} />
      <pre>{JSON.stringify(schema, null, 2)}</pre>
    </main>
  )
}
```

把 `amount` 行右侧的标题改为「成交金额」，移开焦点。下方的 `properties.amount.title` 会更新，字段名 `amount` 和默认值 `12800` 保持不变。再点齿轮修改金额上限，检查 `maximum` 的变化。

## 项目介绍

### 设计字段

| 设计动作 | 在 Schema 中的结果 |
| --- | --- |
| 在对象里新增字段 | 字段定义写入 `properties`，字段名加入同层的 `propertyOrder` |
| 拖动字段排序 | 同层移动更新 `propertyOrder`。跨组移动也会改变数据路径 |
| 定义数组元素 | `items` 描述每一项的结构。例如用一个对象表示图表中的一个数据系列 |
| 设置单选或下拉选项 | `options` 中的 `label` 是显示文案，`value` 是实际选项值 |
| 设置显隐条件 | `onShow` 保存表达式。例如给单位字段设置 `'showUnit'`，由同层开关决定是否显示 |
| 设置表单字段外观 | 在齿轮面板中用 `css-code` 编辑字段、标题和内容样式。JSONEditor 自动应用 [`style`、`titleStyle` 和 `contentStyle`](../../docs/guide/schema.md#field-styles) |
| 编辑组件 CSS | 选择「自定义样式」即 `css-code`，在齿轮面板中编辑默认样式和输入提示。默认值以[嵌套样式对象](../../docs/types/css-code.md)保存 |

### 保存与使用

- `data` 接收当前 Schema，`onChange(nextSchema)` 返回修改后的完整定义。应用可以按组件类型和版本保存这份定义。
- 将定义传给 JSONEditor 的 `schemaData`。新建卡片时用 [JSONUtils](../json-utils/README.md) 的 `schema2json(schema)` 生成初始数据，已有卡片用 `schema2json(schema, savedValues)` 补齐新字段。字段改名或跨组移动后，应用需要把旧值迁移到新路径。
- `jsonView` 开启源码视图，默认只读。设为 `jsonViewReadOnly={false}` 后允许编辑。`theme` 和 `darkMode` 可以单独设置，也可以通过 `options` 与 JSONEditor 共享。

如果应用也要直接导入 JSONEditor 和 JSONUtils，请一并声明这两个依赖。参见[从设计到保存的完整示例](https://json-editor-docs.netlify.app/guide/quick-start.html)。

```bash
npm install @wibetter/json-editor @wibetter/json-utils
```

### 结构锁定模式

组件发布后，给设计器传入 `lockStatus` 即可固定字段名、类型、层级和顺序，例如 `<SchemaEditor data={schema} lockStatus onChange={setSchema} />`。

锁定时仍可修改允许编辑的标题、默认值和高级属性，也能增删选项。整份 Schema 源码始终只读。锁定状态只影响当前设计器实例，无需写入 Schema。

### 扩展字段类型

在首次渲染前，从 `@wibetter/json-schema-editor` 导入 `registerSchema` 注册类型，用 `schemaRegistry.get(type)` 查询描述。`defaultSchema` 定义新字段的初始值，`propsSchema` 定义齿轮弹窗里的可编辑属性。再用 JSONEditor 的 `registerRenderer` 注册同名控件。

[自定义配置类型](https://json-editor-docs.netlify.app/advanced/custom-type.html)展示了如何实现两个编辑器共用的渐变配色器。旧项目使用的 `typeList` 已移除，请按[升级指南](https://json-editor-docs.netlify.app/guide/migration-v8.html)改用注册方法。

## 参与贡献

欢迎提交 [Issue](https://github.com/wibetter/json-editor/issues) 或 [Pull Request](https://github.com/wibetter/json-editor/pulls)。反馈设计器问题时，请附上初始 Schema、操作步骤和预期的字段结构。
