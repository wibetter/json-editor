/*
 * 提供设计器初始化用的根 Schema，按功能、样式和数据三个分组排列示例字段。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  properties：存放所有的子字段数据内容
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  readOnly：字段项可设置是否可编辑
 *  required：指定必填子字段的键名
 *  propertyOrder：按序存放所有子字段的key值（排序功能）
 */

export const initJSONSchemaData = {
  type: 'object',
  title: 'jsonSchemaObject',
  properties: {
    func: {
      type: 'object',
      title: '功能设置',
      properties: {
        a: {
          title: '单文本框',
          type: 'input',
          default: '', // 默认值
          description: '', // 字段项的说明和描述
          placeholder: '', // 输入提示
          isRequired: false,
        },
      },
      propertyOrder: ['a'],
    },
    style: {
      type: 'object',
      title: '样式设置',
      properties: {
        b: {
          title: '单文本框',
          type: 'input',
          default: '', // 默认值
          description: '', // 字段项的说明和描述
          placeholder: '', // 输入提示
        },
      },
      propertyOrder: ['b'],
    },
    data: {
      type: 'object',
      title: '数据设置',
      properties: {
        c: {
          title: '单文本框',
          type: 'input',
          default: '', // 默认值
          description: '', // 字段项的说明和描述
          placeholder: '', // 输入提示
          isRequired: false,
        },
      },
      propertyOrder: ['c'],
    },
  },
  propertyOrder: ['func', 'style', 'data'],
};
