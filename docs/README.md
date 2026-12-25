# JSON Editor 使用手册 {#json-editor-开发者手册}

## 通过 npm 安装

在已有 React 项目中运行以下命令，即可使用[快速开始](./guide/quick-start.md#安装)中的指标卡示例。

```bash
npm install @wibetter/json-editor @wibetter/json-schema-editor @wibetter/json-utils
```

如果只需其中一项功能，可以直接打开对应的安装说明与示例。

| 想完成的任务 | 阅读入口 | 示例源码 |
| --- | --- | --- |
| 设计组件的字段、分组和默认值 | [SchemaEditor](./guide/schema-editor.md) | `examples/Designer.jsx` |
| 渲染组件的配置面板，更新当前实例 | [JSONEditor](./guide/json-editor.md) | `examples/Panel.jsx` |
| 从 JSON 推断字段定义，合并已保存的数据 | [JSONUtils](./guide/quick-start.md#接入已有配置) | `json2schema` 和 `schema2json` |
| 串联设计、编辑、预览和保存 | [快速开始](./guide/quick-start.md) | `examples/Workbench.jsx` |
| 查看每个控件的效果、配置和输出 | [36 种配置类型](./types/index.md) | `examples/fields/` |
| 计算金额、控制显隐、切换控件 | [属性配置联动](./guide/linkage.md) | `examples/Linkage.jsx` |
| 设置主色、按钮和明暗模式 | [主题品牌色](./guide/theme.md) | `examples/Theme.jsx` |
| 开发专用控件并加入设计器 | [自定义配置类型](./advanced/custom-type.md) | `examples/Custom.jsx` |

[下载完整源码与离线示例](/play/examples.zip)

## 本地阅读与构建

在仓库根目录使用 Node.js 20 和 npm。VitePress 会把示例文件嵌入正文，建议通过文档站阅读。

```bash
# 工作区提供编辑器和 React，docs 单独管理 VitePress 与示例打包依赖。
npm install --no-package-lock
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

离线示例将脚本合并到下载包中，解压后直接打开 `index.html` 即可试用。

在 `/play/index.html?demo=Panel` 查看面板，改为 `Designer` 查看模型设计器，或改为 `input-table` 等类型名查看对应控件。对照页面在浏览器中重新截图，图片放入 `docs/public/images`。`docs/public/play` 为构建缓存，发布目录是 `online-docs`。
