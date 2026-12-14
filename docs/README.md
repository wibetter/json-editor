# JSON Editor 开发者手册

本手册面向低代码平台、可视化搭建工具和组件库的开发者。通过[指标卡示例](./guide/quick-start.md)可以把组件设计器、组件属性面板和 React 画布接入同一份节点状态。

- [工具定位与数据流](./guide/introduction.md)说明组件 Schema 和实例 props 的存储边界。
- [SchemaEditor 开发者指南](./guide/schema-editor.md)介绍设计器接入、配置项操作、源码编辑和注册 API。
- [完整配置类型参考](./types/index.md)按用途展开 34 种默认配置类型和 4 种旧版配置类型的参数、完整 Schema、效果图与写入格式。
- [表格选择](./types/selection.md#表格选择-input-table)介绍如何配置多列搜索、单选和多选并读取完整行数据。
- [主题品牌色](./guide/theme.md)介绍如何设置 JSONEditor 的全局品牌色、实例品牌色和主按钮颜色。
- [属性配置联动](./guide/linkage.md)和[自定义配置类型](./advanced/custom-type.md)说明如何扩展属性面板。

## 本地阅读与构建

文档站使用 VitePress 1.x，使用 Node.js 20 和 npm 即可单独运行。以下命令均在仓库根目录执行。

```bash
npm ci --prefix docs
npm run docs:dev
```

打开终端显示的本地地址。生成静态站点并在本地预览时运行以下命令。

```bash
npm run docs:build
npm run docs:preview
```

构建产物位于仓库根目录的 `online-docs/`。[在线手册](https://json-editor-docs.netlify.app/) 使用站点根路径 `/`，可在 `docs/.vitepress/config.mts` 中调整。
