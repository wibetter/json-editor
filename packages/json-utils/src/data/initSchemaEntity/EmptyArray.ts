/*
 * 提供空数组模板，默认数据为空列表，预留对象型 items 以便根据样本推断元素结构。
 */

export const EmptyArray = {
  type: 'array',
  title: '数组Array',
  description: '',
  default: [],
  items: {
    type: 'object',
    title: '数组项',
    description: '',
    properties: {},
    propertyOrder: [],
  },
};
