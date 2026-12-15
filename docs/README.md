# JSON Editor 开发者手册

第一次接入，建议从[指标卡示例](./guide/quick-start.md)开始。示例把设计器、属性面板和画布放在同一页。改一次标题，点「保存设计」后刷新页面，就能看到字段定义、组件数据和保存操作各自的作用。

| 你想做什么 | 从这里开始 |
| --- | --- |
| 给已有 React 组件加属性面板 | [选择接入方式](./guide/introduction.md#选择接入方式)，确认要传入的 Schema 和组件数据 |
| 开放一个新属性 | [给指标卡添加说明](./guide/schema.md)，按字段名核对回调和画布 |
| 让使用者在线设计面板 | [接入 SchemaEditor](./guide/schema-editor.md)，配置字段、分组、默认值和源码编辑 |
| 查某个控件的参数和输出 | [35 种配置类型参考](./types/index.md)，可复制整段 Schema 试用 |
| 选中一行并保留未展示的属性 | [表格选择](./types/selection.md#表格选择-input-table)，查看单选、多选和清空的结果 |
| 设置接口、上传图片或填写公式 | [数据源配置](./types/data-source.md)和[功能配置](./types/features.md)，确认需要由应用提供的接口和数据 |
| 根据其他字段控制显示、切换输入方式 | [属性配置联动](./guide/linkage.md)，用当前数据试算表达式 |
| 为组件点击事件配置刷新动作 | [事件](./types/events.md)和[组件事件与动作配置方案](./advanced/component-events.md)，了解动作目录、参数设置和保存格式 |
| 给编辑器和组件配色 | [设置编辑器主题](./guide/theme.md)，或[让组件颜色跟随品牌色](./types/style.md#颜色-color) |
| 增加业务专用控件 | [渐变配色器教程](./advanced/custom-type.md)，从预览到注册和保存 |

## 本地阅读与构建

直接阅读可打开[在线手册](https://json-editor-docs.netlify.app/)。要修改文档，请使用 Node.js 20 和 npm，在仓库根目录运行以下命令。首次运行或文档依赖变更后需要安装依赖。

```bash
npm ci --prefix docs
npm run docs:dev
```

打开终端显示的地址。正文在 `docs/` 下，各分类页复用 `docs/types/index.md` 中相应的示例。修改一份控件说明后，可以同时在分类页和完整参考页检查结果。

结束开发预览后，生成静态站点并检查最终页面。

```bash
npm run docs:build
npm run docs:preview
```

构建会重新生成 `online-docs/`。请把正文修改保存在 Markdown 源文件中。站点默认部署在根路径 `/`，如需使用子路径，可调整 `docs/.vitepress/config.mts` 中的 `base` 后重新构建。
