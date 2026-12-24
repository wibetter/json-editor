# JSON 可视化工具
提供 JSON 与 JSON Schema 的可视化编辑能力，内置 JSONEditor、SchemaEditor，可通过表单化界面维护 schema 和 json 数据，可用于支持组件与页面的配置可视化。

1. [SchemaEditor](./packages/json-schema-editor/README.md): 以表单的形式编辑 schema 数据，可用于在线设计组件的配置面板;
2. [JSONEditor](./packages/json-editor/README.md): 以表单的形式编辑 json 数据，可用于充当组件的配置面板;
3. [JSONUtils](./packages/json-utils/README.md): 提供 Schema 与 JSON 双向转换、字段路径查询和内置字段模板。

### 在线Demo
1. [点击访问在线Demo 8.x](https://wibetter.github.io/json-editor/online-demo/8.0.1/index.html) 
2. [点击访问在线Demo 7.x](https://wibetter.github.io/json-editor/online-demo/7.1.0/index.html) 
3. [点击访问在线Demo 6.x](https://wibetter.github.io/json-editor/online-demo/6.0.0/index.html)  


### 使用说明

从 8.1 起，两个编辑器直接从包名导入并自动加载基础样式。普通字段同步展示，富文本、公式和源码视图等控件首次展示时再加载。详见[性能与按需加载](./docs/guide/performance.md)。

```jsx
// 设计组件模型，再使用同一份 Schema 渲染属性配置面板。
import SchemaEditor from '@wibetter/json-schema-editor';
import JSONEditor from '@wibetter/json-editor';
```

[升级到 8.0.0 的破坏性改动与迁移步骤](./docs/guide/migration-v8.md)

[组件事件与动作配置方案](./docs/advanced/component-events.md) · [事件配置示例](./docs/types/index.md#事件配置-event-action)

[官方使用手册](https://json-editor-docs.netlify.app/) · [快速开始](https://json-editor-docs.netlify.app/guide/quick-start.html) · [35 种内置配置类型](https://json-editor-docs.netlify.app/types/) · [属性配置联动](https://json-editor-docs.netlify.app/guide/linkage.html) · [自定义配置类型](https://json-editor-docs.netlify.app/advanced/custom-type.html)

1. [json-schema-editor](./packages/json-schema-editor/README.md);
2. [json-editor](./packages/json-editor/README.md);
3. [json-utils](./packages/json-utils/README.md)。
