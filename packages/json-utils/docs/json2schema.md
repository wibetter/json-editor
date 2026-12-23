# json2schema(jsonData)

根据json内容数据生成对应的schema数据（json结构数据）

- `jsonData` `<Object>` json内容数据对象。

## Example:

```js
import { json2schema } from '@wibetter/json-utils';
const jsonData = {
  a: 'text1',
  field_2: 'text2',
  field_3: 'text13',
};
const curJsonSchema = json2schema(jsonData);
```

**node端使用方法**

```js
const { json2schema } = require('@wibetter/json-utils');
const jsonData = {
  a: 'text1',
  field_2: 'text2',
  field_3: 'text13',
};
const curJsonSchema = json2schema(jsonData);
```

**输出的 Schema**

```json
{
  "type": "object",
  "title": "对象Object",
  "description": "",
  "properties": {
    "a": {
      "title": "单文本框",
      "type": "input",
      "default": "",
      "description": "",
      "placeholder": ""
    },
    "field_2": {
      "title": "单文本框",
      "type": "input",
      "default": "",
      "description": "",
      "placeholder": ""
    },
    "field_3": {
      "title": "单文本框",
      "type": "input",
      "default": "",
      "description": "",
      "placeholder": ""
    }
  },
  "propertyOrder": [
    "a",
    "field_2",
    "field_3"
  ]
}
```
