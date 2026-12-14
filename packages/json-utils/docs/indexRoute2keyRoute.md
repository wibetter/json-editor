## indexRoute2keyRoute(indexRoute, targetJsonSchemaObj)

将索引路径转换为字段名路径。每层索引从 0 开始，优先使用 `propertyOrder`，未指定时按 `properties` 的键顺序查找。

- `indexRoute` 为索引路径，如 `"1-1"`。
- `targetJsonSchemaObj` 为根 Schema 对象。

## 示例

下面的 `1-1` 指向第二个分组 `style` 中的第二个字段 `color`。

```js
import { indexRoute2keyRoute } from '@wibetter/json-utils';
// CommonJS 写法
// const { indexRoute2keyRoute } = require('@wibetter/json-utils');

const jsonSchema = {
  type: 'object',
  properties: {
    title: { type: 'input', title: '标题' },
    style: {
      type: 'object',
      title: '外观',
      properties: {
        size: { type: 'number', title: '字号' },
        color: { type: 'color', title: '文字颜色', default: '#1890ff' },
      },
      propertyOrder: ['size', 'color'],
    },
  },
  propertyOrder: ['title', 'style'],
};

const path = indexRoute2keyRoute('1-1', jsonSchema);
// 'style-color'
```
