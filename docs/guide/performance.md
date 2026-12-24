# 部署与故障排查

从包名导入 [JSONEditor](./json-editor.md) 和 [SchemaEditor](./schema-editor.md) 后，编辑器会自动引入基础样式。部分控件在首次展示时请求对应的脚本和样式。部署应用时需要保留这些文件及其相对路径。

## 发布应用

- 确认宿主工程支持 CSS 导入和动态 `import()`。如果需要覆盖默认样式，请在导入编辑器后引入业务样式。
- 使用 AKFun 构建时，上传完整的构建输出目录。部署到子目录时，确认 `assetsPublicPath` 与实际资源地址一致。
- 更新应用时，先上传脚本和样式，再更新页面入口。为方便已打开的页面继续加载控件，建议暂时保留上一版本的静态资源。

## 控件没有正常显示时

| 现象 | 处理方法 |
| --- | --- |
| 控件提示「加载失败」 | 点击该字段的「重新加载」。其他字段仍可编辑。如果问题持续，检查浏览器网络面板中请求失败的脚本和样式地址。 |
| 发版后只有旧页面无法打开某个控件 | 检查页面引用的资源是否已下线。先保存已填写的数据，再刷新页面。 |
| 控件提示「渲染失败」 | 检查字段的 Schema、组件实现和浏览器控制台中的报错。 |
| 自动化测试偶尔找不到富文本或源码编辑器 | 等待对应控件出现在页面上，再读取内容或执行操作。 |

## AKFun 开发环境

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
