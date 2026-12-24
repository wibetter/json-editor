先打开解压目录下的 index.html，在浏览器中选一个示例。页面只使用打包好的本地脚本和样式。部分浏览器会限制本地文件存储，可在本地 HTTP 服务中试用保存功能。

开发时进入 examples 目录，运行 npm install 和 npm run dev。示例使用 React 18、Vite 和仓库对应版本的三个编辑器相关包。三个包位于 examples/packages，作为本地工作区依赖安装，其他依赖由 npm 下载。

main.jsx 默认挂载 Workbench。要单独运行一个示例，将 import Workbench from './Workbench.jsx' 的路径改成下列文件之一，保留导入名即可。

Panel.jsx       JSONEditor 配置面板
Designer.jsx    SchemaEditor 组件模型设计器
BasicPanel.jsx  JSONEditor 轻量版，开启「自定义颜色」后加载取色器
BasicDesigner.jsx  JSONSchemaEditor 轻量版，首次查看源码时加载源码视图
Workbench.jsx   设计、编辑、预览与保存
Linkage.jsx     数据计算、显隐和控件切换
Theme.jsx       品牌色与暗黑模式
Custom.jsx      注册渐变配色器
Field.jsx       单个配置类型，在文件中替换 fields/slider.json 即可切换示例

轻量版从对应包的 esm/basic.mjs 导入组件，自带基础样式。离线预览使用合并后的脚本。要查看按需加载的网络请求，切换到任一轻量版示例后执行 npm run build 和 npx vite preview，用浏览器打开预览地址，在「网络」面板中筛选 JS。

metric.json 是指标卡的模型。saved.json 中的示例数据按类型传给 Field 的 saved 属性。事件示例还需传入 events.json 作为 options。上传字段在离线版仅回显图片。自行运行源码前请将 uploadAction 换成可用的业务上传接口。
