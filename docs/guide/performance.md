# 性能与按需加载

从 8.1 起，两个编辑器都从包名直接导入。编辑器自动引入基础样式，并在第一次显示复杂控件时加载它所需的代码。业务组件只需提供模型和数据。

```jsx
// 面板、设计器和插件 API 始终从包根入口导入，复用同一份注册表。
import JSONEditor, { registerRenderer } from '@wibetter/json-editor'
import SchemaEditor, { registerSchema } from '@wibetter/json-schema-editor'
```

## 什么时候加载

| 用户操作 | 编辑器行为 |
| --- | --- |
| 打开只有文本、数字、开关等常规字段的面板 | 直接展示基础控件 |
| 打开开关，显隐表达式使颜色字段首次出现 | 加载颜色控件，打开自定义取色面板时再加载取色器 |
| 展示富文本字段 | 加载富文本编辑器及专用样式，无需单独安装 BraftEditor |
| 展示 JSON、代码或 HTML 字段 | 加载对应字段和所需的 Ace 模块 |
| 展示公式或事件配置 | 加载公式控件或事件面板 |
| 从设计树切换到源码模式 | 加载源码视图 |
| 隐藏后再次显示同类控件 | 在当前页面复用已加载的模块，字段值仍各自独立 |

**首次显示可能就在首屏。** 例如面板一打开就有富文本预览，浏览器会立即开始加载对应模块。如果某组设置只在开启功能后才有意义，可以用 [显隐联动](./linkage.md) 控制它何时出现。

## 在浏览器中检查

1. 打开 [取色器示例](./json-editor.md#按需加载) 或 [源码视图示例](./schema-editor.md#按需加载)，选择「在新窗口打开」。
2. 在开发者工具的「网络」面板中筛选 JS 并刷新页面，观察初始请求。
3. 开启「自定义颜色」或点击「查看 Schema 源码」。检查新增请求，再切换一次，确认同类模块可以复用。

实际文件名和请求数量取决于应用的构建配置。下载包中的离线预览会合并资源以支持直接打开本地文件。观察分块时请使用在线示例或下载工程的生产构建。

## 部署和错误处理

- 宿主工程需要支持 CSS 导入和动态 `import()`。使用 AKFun 时，将应用构建输出的整个目录一起部署。子目录部署时检查 `assetsPublicPath` 与实际资源地址一致。
- 发版时先上传分块和样式，再更新页面入口。旧页面可能仍在运行，建议暂时保留上一版本的静态文件。
- 控件加载期间显示骨架屏。资源请求失败时，点该字段的「重新加载」，其他字段仍可编辑。如果旧版本的资源已下线，保存数据后刷新页面。
- 如果提示「控件渲染失败」，检查组件实现、Schema 和浏览器控制台。重新请求同一份代码通常无法修复配置错误。

### AKFun 开发环境

下载工程已经配置好浏览器入口。已有 AKFun 5.3.5 工程如果在开发时只解析 `require` 条件，可能将异步模块合并进首屏。将下面的设置合并到 `akfun.config.js` 中的 `webpack.resolve`，重启开发服务器后再检查网络请求。

```js
// 让浏览器优先选用支持分块的 ESM 入口，保留构建工具默认的其他解析条件。
module.exports = {
  webpack: {
    resolve: { conditionNames: ['browser', '...'] },
  },
}
```

## 自定义重型控件

[自定义配置类型](../advanced/custom-type.md) 同样可以延后加载。在应用启动时注册一个组件，由它在首次渲染时通过 React.lazy 导入实际实现。下面的 `ReportPicker` 需要提供默认导出，并按自定义渲染器协议接收属性。

```jsx
import React, { Suspense, lazy } from 'react'
import { registerRenderer } from '@wibetter/json-editor'

// 在模块作用域创建一次，多个字段可以共享模块请求。
const ReportPicker = lazy(() => import('./ReportPicker'))

// 将原有字段属性完整传给实际控件，等待期间保留可读的状态提示。
function DeferredPicker(props) {
  return (
    <Suspense fallback={<span role="status">正在加载报表选择器</span>}>
      <ReportPicker {...props} />
    </Suspense>
  )
}

// 注册方法和渲染组件从同一包导入。需要在模型设计器中展示时，再注册对应 Schema。
registerRenderer({ type: 'report-picker', component: DeferredPicker })
```

自定义组件自行负责加载异常处理。建议在应用侧为异步组件设置错误边界，避免请求失败影响其他区域。

## 从 8.0 迁移

原先从包根入口导入的业务代码可以继续使用。使用过 `/esm/basic.mjs` 或 `/lib/index` 的项目，可以将组件和注册方法一起改成从包名导入。旧路径保留兼容转发。手动引入的 `/lib/index.css` 可移除，业务覆盖样式放在编辑器导入之后。

自动化测试若在挂载后立即读取富文本、取色器、公式按钮或 Ace 实例，请改为等待目标控件出现。CommonJS 工程可以继续使用原有模块格式，二次打包后是否保留独立网络请求取决于宿主打包器。
