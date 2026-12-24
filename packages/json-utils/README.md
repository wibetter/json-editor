# JSONUtils

`@wibetter/json-utils` 是一个用 TypeScript 编写的 JSON 与 Schema 工具包。可以从已有配置推断表单结构、给存量数据补齐新字段，也可以按路径定位某个值或字段定义。

- 支持浏览器和 Node.js，可独立使用，无需安装 React。
- 与 [SchemaEditor](../json-schema-editor/README.md) 和 [JSONEditor](../json-editor/README.md) 共用字段模板和路径规则。
- 提供 ESM、CommonJS 和 TypeScript 类型声明。

## 文档

[在线文档](https://json-editor-docs.netlify.app/) · [字段配置与数据结构](https://json-editor-docs.netlify.app/guide/schema.html) · [JSON 转 Schema](./docs/json2schema.md) · [Schema 转 JSON](./docs/schema2json.md)

## Playground 体验

在[在线 Demo](https://wibetter.github.io/json-editor/online-demo/8.0.1/index.html) 中打开双栏编辑，给一个分组新增文本字段，观察 JSONEditor 中已有字段的值和新增的输入框。这个示例用 `schema2json(nextSchema, previousValues)` 在模型变化后更新数据。

## 通过 npm 安装

在项目根目录安装 [@wibetter/json-utils](https://www.npmjs.com/package/@wibetter/json-utils)。单独使用工具函数时无需安装 React 或两个编辑器。

```bash
npm install @wibetter/json-utils
```

在使用 Vite、Webpack 等打包工具的前端项目中，可以按名称导入需要的函数。

```js
import { json2schema, schema2json } from '@wibetter/json-utils'

const saved = { title: '昨日订单量', count: 0 }
const schema = json2schema(saved)
console.log(schema.properties.count.type) // 'number'
console.log(schema2json(schema, saved)) // { title: '昨日订单量', count: 0 }
```

直接用 Node.js 运行 `.mjs` 文件时，包名会解析到 CommonJS 入口。请把上例的导入语句替换为以下两行。

```js
import jsonUtils from '@wibetter/json-utils'
const { json2schema, schema2json } = jsonUtils
```

## 运行项目

Node.js 项目也可以用 CommonJS。假设一张订单卡已有标题和订单量，现在要加一个「显示单位」开关。把下面的代码保存为 `card.cjs`，运行 `node card.cjs`。

```js
const {
  json2schema,
  schema2json,
  getJsonDataByKeyRoute,
  getSchemaByKeyRoute,
} = require('@wibetter/json-utils')

const saved = { title: '昨日订单量', count: 0 }
const schema = json2schema(saved)
schema.properties.showUnit = { type: 'boolean', title: '显示单位', default: true }
schema.propertyOrder.push('showUnit')

const values = schema2json(schema, saved)
console.log(JSON.stringify(values))
console.log(getJsonDataByKeyRoute('count', values))
console.log(getSchemaByKeyRoute('count', schema).type)
```

运行结果中，`count` 保留了原来的零值，新字段 `showUnit` 使用默认值。

```text
{"title":"昨日订单量","count":0,"showUnit":true}
0
number
```

## 项目介绍

### 生成字段定义与实例数据

| 方法 | 适用场景 |
| --- | --- |
| `json2schema(sample)` | 根据 JSON 样本推断字段类型和顺序。业务标题、取值范围和联动规则可以在推断后补充 |
| `schema2json(schema)` | 按字段定义和默认值创建一份实例数据 |
| `schema2json(schema, saved)` | 复用相同路径下类型兼容的值，为新字段补默认值。普通对象中未声明的字段可能被移除 |
| `normalizeSchema(schema)` | 递归补齐对象和数组元素中缺失的 `propertyOrder`，保留已有顺序 |
| [`json2treeData(data, '')`](./docs/json2treeData.md) | 将嵌套数据转换为可供树形选择器使用的节点 |

推断出的 Schema 使用控件模板的默认值。需要恢复原始内容时，像上例一样把 `saved` 作为第二个参数传给 `schema2json`。字段改名或移动到其他分组时，请先迁移对应的值。

### 按路径查询

例如 `rows-0-name` 表示 `data.rows[0].name`。字段名本身含有 `-` 或 `~` 时，先用 `fieldSegment` 编码该段。`fieldSegment('user-name')` 返回 `'user~1name'`，可以和嵌套路径 `'user-name'` 区分开。

| 方法 | 查询结果 |
| --- | --- |
| [`getJsonDataByKeyRoute(route, data)`](./docs/getJsonDataByKeyRoute.md) | 路径对应的实际值 |
| `getSchemaByKeyRoute(route, schema)` | 路径对应的字段定义。`rows-items-name` 和 `rows-0-name` 指向同一份数组元素定义 |
| [`getSchemaByIndexRoute(index, schema)`](./docs/getSchemaByIndexRoute.md) | 按 `propertyOrder` 中从零开始的位置查找字段定义 |
| [`indexRoute2keyRoute(index, schema)`](./docs/indexRoute2keyRoute.md) | 将设计树的索引路径转成键路径。上例中 `'1'` 对应 `'count'` |
| `keyRoute2indexRoute(route, schema)` | 将键路径转成设计树的索引路径。上例中 `'count'` 对应 `'1'` |

### 模板与比较

从 `TypeDataList` 取字段模板时，先用 `objClone(TypeDataList.input)` 复制一份，再修改标题或默认值。`isEqual` 会深度比较完整内容。只有在数据变化时一定会更新 `id` 或 `lastUpdateTime` 的场景下，才适合用 `isEqualByIdT` 快速比较。

### 旧接口迁移

8.x 已移除 `oldSchemaToNewSchema`、`oldSchemaToNewSchemaV1` 和 `migrateTemplate`。请先在旧版本完成存量数据迁移，再升级。`schemaMetaList` 改用 `TypeDataList`，`metaElemAnalyzer` 已移除。详见[升级指南](https://json-editor-docs.netlify.app/guide/migration-v8.html)。

## 参与贡献

欢迎提交 [Issue](https://github.com/wibetter/json-editor/issues) 或 [Pull Request](https://github.com/wibetter/json-editor/pulls)。反馈转换或查询问题时，请提供最小输入、调用方式和预期输出。
