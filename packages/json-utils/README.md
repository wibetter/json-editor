# json-utils
> 提供 Schema 与 JSON 双向转换、字段路径查询和内置字段模板

> json: JSON(JavaScript Object Notation, JS对象简谱) 是一种轻量级的数据交换格式。

> schema: 一般用来描述JSON的数据格式，常用于json数据格式的校验。（[json schema官网](http://json-schema.org/learn/getting-started-step-by-step.html)）

## json工具集合 / json工具方法清单

### 8个通用的json工具方法
- getJsonDataByKeyRoute([使用示例](./docs/getJsonDataByKeyRoute.md)): 根据key值路径获取对应的json数值对象（比如用于获取json数据中'data-user-name'对应的数据）
- getSchemaByIndexRoute([使用示例](./docs/getSchemaByIndexRoute.md)): schema工具方法，根据index索引路径获取对应的schema数据对象（比如通过'2-1'获取schema中第3个子对象中的第2个字段对应的数据）
- getSchemaByKeyRoute: schema工具方法，根据key路径获取对应的schema数据对象（比如通过'style-padding'获取schema数据）
- indexRoute2keyRoute([使用示例](./docs/indexRoute2keyRoute.md)): schema工具方法，根据index索引路径转换对应的key值路径
- keyRoute2indexRoute：schema工具方法，根据key值路径获取对应的index索引路径
- json2schema([使用示例](./docs/json2schema.md)): 根据json数据内容生成对应的schema数据
- schema2json([使用示例](./docs/schema2json.md)): 根据schema结构数据生成一份对应的json数据内容
- json2treeData([使用示例](./docs/json2treeData.md)): 根据当前的json生成对应的treeData（供antd的TreeSelect等使用）

### json数据内容相关的操作方法
- getParentKeyRoute: 获取父元素的key路径值
- getParentKeyRoute_CurKey: 获取父元素的key路径值和当前key

### schema相关的操作方法
- isSameParent: 判断是否是同一个父元素
- getParentIndexRoute: 获取父元素的路径值
- getNextIndexRoute: 获取下一个兄弟元素的路径值
- getParentIndexRoute_CurIndex: 获取父元素的路径值和当前index
- moveForward: 将当前路径值向前移动一位
- moveBackward: 将当前路径值向后移动一位
- getCurPosition: 判断当前元素在目标元素的位置 前 or 后（根据当前元素的位置和目标元素的位置）
- isStructuredSchema: 判断是否为结构化schema数据（一级schema为object类型，其所有二级schema为object类型）

### 纯工具方法
- objClone: js对象数据深拷贝，避免数据联动
- `isEqual(a, b)` 深度比较完整内容，包括嵌套对象、数组、`id` 和 `lastUpdateTime`。即使两次写入发生在同一毫秒，也能识别内容变化。
- `isEqualByIdT(a, b)` 仅适用于每次内容变化都会更新 `id` 或 `lastUpdateTime` 的数据。任一标识不同就返回 `false`，两者都匹配且至少一个有值时跳过其他字段的比较，均缺失时回退到深度比较。
- hasProperties: 判断当前属性是否存在（数值为false、0、null也会判断为存在的属性）

### 数值类型判断
- isURL
- isString
- isNumber
- isBoolean
- isDateStr
- isDateTimeStr
- isTimeStr
- isArray
- isSelect
- isObject
- isQuantity
- isColor
- isFunction

### 业务相关的json工具方法
> 主要在JSON数据可视化组件中使用（[JSONSchema](https://github.com/wibetter/json-schema-editor)、[JSONEditor](https://github.com/wibetter/json-editor)）
- isContainerSchema: 判断是否是容器类型元素，用于确认是否能添加子元素
- isEmptySchema: 判断是否为空的Schema
- `TypeDataList` 提供内置字段模板。创建字段前先复制模板，避免修改共享对象。

## 旧接口迁移

**破坏性改动**　本次删除了已公开导出的 `oldSchemaToNewSchema`、`oldSchemaToNewSchemaV1` 和 `migrateTemplate`。升级前请在原版本完成一次性迁移。字段类型使用 `type`，选择项使用 `options: [{ label, value }]`，旧内置三分组模板的数据组使用 `type: 'object'`。

`normalizeSchema` 只补齐对象和数组元素中缺失的字段顺序。`schema2json` 与 `json2schema` 仍提供双向数据生成功能。字段路径统一使用 `fieldPath(route)`，键内的连字符和波浪号请先通过 `fieldSegment` 编码。

原 `schemaMetaList` 已移除，改为从 `@wibetter/json-utils` 导入 `TypeDataList`。原 `metaElemAnalyzer` 统计接口已移除，没有等价替代。需要统计时由业务按自己的字段分类遍历 Schema，注意对象的 `properties` 和数组的 `items`。

## 快速使用

```
npm install --save @wibetter/json-utils
```

```js
// 获取schema转json的方法
const { schema2json } = require('@wibetter/json-utils');
const jsonSchema = {
  ...
};
const curJsonData = {
  ...
}

const jsonData = schema2json(jsonSchema, curJsonData); // schema2json
```

字段公式的用法及 `evalExpression` 的新导入路径见 [JSONEditor 字段公式](../json-editor/README.md#字段公式)。
