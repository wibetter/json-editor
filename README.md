# JSON Editor · JSON 可视化编辑工具

[在线文档](https://json-editor-docs.netlify.app/) · [在线体验](https://wibetter.github.io/json-editor/online-demo/8.x/index.html) · [快速开始](#快速开始) · [36 种配置类型](https://json-editor-docs.netlify.app/types/)

JSON Editor 可以在 React 项目中把 JSON 配置变成表单。用户可以在界面上设计字段、填写内容，应用通过 `onChange` 拿到完整的 JSON，用它更新页面或保存配置。

以报表中的指标卡为例，设计者决定开放标题、金额和单位三个字段，并加一个「显示单位」开关。报表作者可以复用这套配置，分别填写「本月成交额」和「昨日订单量」两张卡片的数据。

## 使用场景

| 你要做什么 | 选用哪个包 | 得到什么 |
| --- | --- | --- |
| 给页面设计器、图表或后台设置页加一个属性面板 | [JSONEditor](./packages/json-editor/README.md)<br>`@wibetter/json-editor` | 用户在表单中填写的 JSON 数据 |
| 让产品人员自己调整配置顺序、设置默认值和联动规则 | [SchemaEditor](./packages/json-schema-editor/README.md)<br>`@wibetter/json-schema-editor` | 一份可以复用的表单定义（Schema） |
| 从已有 JSON 生成组件模型定义（schemaData） | [JSONUtils](./packages/json-utils/README.md)<br>`@wibetter/json-utils` | 推断出的 Schema 或合并后的 JSON，无需 React |

三个包可以独立使用。组合使用时，把 SchemaEditor 输出的模型传给 JSONEditor 的 `schemaData`，把每张卡片自己的值传给 `jsonData`。

## 功能特点

- **可视化配置**，用对象给字段分组，用数组定义可重复的条目。发布后可以锁定结构，允许用户继续编辑标题和默认值。
- **内置 [36 种配置类型](https://json-editor-docs.netlify.app/types/)**，涵盖文本、数字、日期、表格选择、图片上传、富文本、颜色和边框等，也能[注册业务控件](https://json-editor-docs.netlify.app/advanced/custom-type.html)。
- **支持表达式联动**，通过 `onShow` 控制显隐，通过 `typeOn` 切换控件。联动、公式试算与 `evalExpression` 共用由 Acorn 解析的[公式语法](./docs/guide/linkage.md#syntax)，例如用 `ROUND(price * count, 2)` 计算金额。
- **支持设置主题色与暗黑模式**，可用折叠分组或标签页组织表单，也可以按实例设置[主题色与暗黑模式](https://json-editor-docs.netlify.app/guide/theme.html)。

## 快速开始

### 在线Demo

1. [在线 Demo 8.x](https://wibetter.github.io/json-editor/online-demo/8.x/index.html) · 打开双栏编辑，在 SchemaEditor 中修改字段标题，再到 JSONEditor 中填写数据。
2. [在线 Demo 7.x](https://wibetter.github.io/json-editor/online-demo/7.1.0/index.html)
3. [在线 Demo 6.x](https://wibetter.github.io/json-editor/online-demo/6.0.0/index.html)

### 通过 npm 安装

在已有 React 项目中，按需要选择一条命令。

```bash
# 把已有 JSON 渲染成表单
npm install @wibetter/json-editor

# 可视化设计组件模型
npm install @wibetter/json-schema-editor

# 只做数据转换和路径查询，无需 React
npm install @wibetter/json-utils

# 同时使用设计器、属性面板和工具函数
npm install @wibetter/json-editor @wibetter/json-schema-editor @wibetter/json-utils
```

两个编辑器需要版本一致的 React 和 ReactDOM，支持 React 16.9 起的 16.x、17.x 和 18.x。示例使用 React 18，尚未安装时可执行 `npm install react@18 react-dom@18`。从 7.x 升级前请先阅读[迁移指南](./docs/guide/migration-v8.md)。

### 用已有 JSON 生成表单

只需安装 [@wibetter/json-editor](https://www.npmjs.com/package/@wibetter/json-editor)。将以下代码放入 React 项目的 `App.jsx`，启动项目。JSONEditor 会根据数据自动推断文本和数字控件。

```jsx
import React, { useState } from 'react'
import JSONEditor from '@wibetter/json-editor'

export default function App() {
  const [values, setValues] = useState({ title: '昨日订单量', count: 36 })

  return (
    <main>
      <JSONEditor jsonData={values} options={{ cache: false }} onChange={setValues} />
      <pre>{JSON.stringify(values, null, 2)}</pre>
    </main>
  )
}
```

把订单量改为 `42`，移开焦点，下方 JSON 中的 `count` 也会变成 `42`。要指定中文标题、取值范围和显隐条件，可以传入[明确的字段定义](./packages/json-editor/README.md#运行项目)。

### 用 `css-code` 编辑自定义样式

要调整表单外观，在 SchemaEditor 中点击任意内置字段的齿轮，用 `css-code` 分别编辑「字段样式」「标题样式」和「内容样式」。JSONEditor 会自动应用这三项配置。下面的[字段样式示例](./docs/guide/schema.md#field-styles)为标题着色，并调整整行内边距和输入框圆角。

```js
const titleField = {
  type: 'input',
  title: '指标标题',
  style: { root: { padding: '8px' } },
  titleStyle: { '.title-text': { color: '#2451aa' } },
  contentStyle: { input: { 'border-radius': '8px' } },
}
```

要让用户编辑业务组件的 CSS，把下面的模型传给 JSONEditor 的 `schemaData`。将鼠标移入代码区，点击右上角出现的放大按钮即可在弹窗中编辑。

```js
const schemaData = {
  type: 'object',
  properties: {
    wrapperCustomStyle: {
      type: 'css-code',
      title: '自定义样式',
      default: { root: { padding: '16px' }, '.title': { color: '#2451aa' } },
    },
  },
}
```

把 `.title` 的颜色改成 `#c2410c` 后，`onChange` 返回的 `values.wrapperCustomStyle['.title'].color` 会同步更新。语法错误时保留上次有效值，清空后写入 `{}`。字段名可自定义，宿主组件负责渲染样式。详见[自定义样式使用手册](./docs/types/css-code.md)。

### 设计、编辑和预览同一张卡片

[完整示例](https://json-editor-docs.netlify.app/guide/quick-start.html)在同一页展示设计器、属性面板和业务组件。试着把「金额」的字段标题改成「成交金额」，再把当前卡片的金额改为 `0`。前者改变表单文案，后者更新卡片数值。

<img src="./docs/public/images/quick-start/live-update.png" width="520" alt="上方设计指标卡字段，中间编辑当前卡片，下方预览成交额并保存设计">

### 下载示例工程

[下载源码与离线示例](./online-docs/play/examples.zip?raw=true)，解压后直接打开最外层的 `index.html` 即可离线体验。想修改示例时，在解压目录执行以下命令。

```bash
cd examples
npm install
npm run dev
```

## 接入与升级

接入 8.1 时，请只通过包名导入两个编辑器的组件和注册方法。升级时请移除对内部构建文件和样式文件的直接引用。基础样式自动加载，普通字段同步展示，富文本、公式和源码视图等控件首次展示时再加载。详见[部署与故障排查](./docs/guide/performance.md)。

[从 7.x 升级到 8.x](./docs/guide/migration-v8.md) · [属性配置联动](https://json-editor-docs.netlify.app/guide/linkage.html) · [组件事件与动作](./docs/advanced/component-events.md) · [事件配置示例](https://json-editor-docs.netlify.app/types/event-action.html)
