# JSON 可视化工具
提供 JSON 与 JSON Schema 的可视化编辑能力，内置 JSONEditor、SchemaEditor，可通过表单化界面维护 schema 和 json 数据，可用于支持组件与页面的配置可视化。

1. [SchemaEditor](./packages/json-schema-editor/README.md): 以表单的形式编辑 schema 数据，可用于在线设计组件的配置面板;
2. [JSONEditor](./packages/json-editor/README.md): 以表单的形式编辑 json 数据，可用于充当组件的配置面板;
3. [JSONUtils](./packages/json-utils/README.md): 提供 Schema 与 JSON 双向转换、字段路径查询和内置字段模板。

### 当前分支升级说明

以下变更适用于本分支构建的三个包，已发布的 npm 7.0.5 不包含这些变更。升级时请同步更新相关包。

- 编辑器共用宿主同版本的 React 和 ReactDOM，支持 16.9 起的 16.x、17.x、18.x。严格检查 peer 依赖时建议使用 16.11 及以上版本，详见[安装说明](./docs/guide/quick-start.md#安装)。
- 日期控件和公式统一使用 Day.js，继续通过字符串读写日期。见[日期与时间](./docs/types/dates.md)。
- `schemaMetaList` 改用 `TypeDataList`，移除 `metaElemAnalyzer`。设计器使用 `registerSchema` 注册类型，移除 `typeList`。事件目录使用 `options.components` 和 `options.cmpActions`，见[事件配置迁移说明](./docs/advanced/component-events.md)。

### 在线Demo
1. [点击访问在线Demo 7.x](https://wibetter.github.io/json-editor/online-demo/7.1.0/index.html) 
2. [点击访问在线Demo 6.x](https://wibetter.github.io/json-editor/online-demo/6.0.0/index.html)  


### 使用说明

[组件事件与动作配置方案](./docs/advanced/component-events.md) · [事件配置示例](./docs/types/index.md#事件配置-event-action)

[官方使用手册](https://json-editor-docs.netlify.app/) · [快速开始](https://json-editor-docs.netlify.app/guide/quick-start.html) · [35 种内置配置类型](https://json-editor-docs.netlify.app/types/) · [属性配置联动](https://json-editor-docs.netlify.app/guide/linkage.html) · [自定义配置类型](https://json-editor-docs.netlify.app/advanced/custom-type.html)

1. [json-schema-editor](./packages/json-schema-editor/README.md);
2. [json-editor](./packages/json-editor/README.md);
3. [json-utils](./packages/json-utils/README.md)。
