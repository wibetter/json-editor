# JSON Editor 使用手册 {#json-editor-开发者手册}

[快速开始](./guide/quick-start.md)用一张指标卡串联两个编辑器。按需求也可直接阅读下列章节。

| 想完成的任务 | 阅读入口 | 示例源码 |
| --- | --- | --- |
| 设计组件的字段、分组和默认值 | [SchemaEditor](./guide/schema-editor.md) | `examples/Designer.jsx` |
| 渲染组件的配置面板，更新当前实例 | [JSONEditor](./guide/json-editor.md) | `examples/Panel.jsx` |
| 按需加载取色器与源码视图 | [JSONEditor](./guide/json-editor.md#按需加载)、[SchemaEditor](./guide/schema-editor.md#按需加载) | `examples/LazyColor.jsx`、`examples/SourceView.jsx` |
| 串联设计、编辑、预览和保存 | [快速开始](./guide/quick-start.md) | `examples/Workbench.jsx` |
| 查看每个控件的效果、配置和输出 | [35 种配置类型](./types/index.md) | `examples/fields/` |
| 计算金额、控制显隐、切换控件 | [属性配置联动](./guide/linkage.md) | `examples/Linkage.jsx` |
| 设置主色、按钮和明暗模式 | [主题品牌色](./guide/theme.md) | `examples/Theme.jsx` |
| 开发专用控件并加入设计器 | [自定义配置类型](./advanced/custom-type.md) | `examples/Custom.jsx` |

[下载完整源码与离线示例](/play/examples.zip)

## 本地阅读与构建

在仓库根目录使用 Node.js 20 和 npm。VitePress 会把示例文件嵌入正文，建议通过文档站阅读。

```bash
# 工作区提供编辑器和 React，docs 单独管理 VitePress 与示例打包依赖。
npm ci
npm ci --prefix docs
npm run docs:dev
```

```bash
# 构建文档和离线示例到 online-docs，然后启动本地静态预览。
npm run docs:build
npm run docs:preview
```

## 更新示例

正文与交互页共用 `docs/examples` 下的源文件。修改示例后在仓库根目录运行 `npm run build:docs-demos`，重新构建工作区包、在线示例和下载包。启动文档开发服务和构建站点时也会自动执行这一步。

[性能与按需加载](./guide/performance.md)介绍如何通过 `LazyColor` 和 `SourceView` 查看实际网络请求。离线页面合并了资源，支持直接打开本地文件。

在 `/play/index.html?demo=Panel` 查看面板，改为 `Designer` 查看模型设计器，或改为 `input-table` 等类型名查看对应控件。对照页面在浏览器中重新截图，图片放入 `docs/public/images`。`docs/public/play` 为构建缓存，发布目录是 `online-docs`。
