const { keyRoute2indexRoute, normalizeSchema } = require('../dist/index.js');

// 手写 Schema 可省略 propertyOrder，规范化后按字段声明顺序定位。
const jsonSchema = normalizeSchema({
  type: 'object',
  properties: {
    func: {
      type: 'object',
      title: '功能设置',
      properties: {
        mainTitle: { type: 'input', title: '主标题' },
        subTitle: { type: 'input', title: '副标题' },
        backtitle: { type: 'input', title: '图标标题' },
      },
    },
    style: {
      type: 'object',
      title: '样式设置',
      properties: {
        visible: {
          type: 'radio',
          title: '是否展示',
          options: [
            { label: '展示', value: 'show' },
            { label: '隐藏', value: 'hide' },
          ],
        },
      },
    },
  },
});

console.log(keyRoute2indexRoute('func-backtitle', jsonSchema)); // 0-2
