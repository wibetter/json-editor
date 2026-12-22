/*
 * 提供 API 字段的初始 Schema 和空请求数据，分别定义请求地址、方法、请求头和参数的编辑方式与初值。
 */

export const initApiData = {
  type: 'api',
  title: 'API 配置',
  isContainer: false,
  properties: {
    url: {
      type: 'url',
      title: '请求地址',
      default: '',
      description: 'API 的 URL',
      isRequired: true,
    },
    method: {
      type: 'select',
      title: '请求方式',
      default: 'get',
      options: [
        { label: 'GET', value: 'get' },
        { label: 'POST', value: 'post' },
        { label: 'PUT', value: 'put' },
        { label: 'DELETE', value: 'delete' },
      ],
      isRequired: true,
    },
    headers: {
      type: 'json',
      title: '请求头',
      default: '{}',
      description: '请求头对象',
    },
    data: {
      type: 'json',
      title: '请求参数',
      default: '{}',
      description: '请求体或查询参数',
    },
  },
  propertyOrder: ['url', 'method', 'headers', 'data'],
};

/** 尚未配置请求时使用的空数据，默认请求方法为 GET。 */
export const EmptyApiCont = {
  url: '',
  method: 'get',
  headers: {},
  data: {},
};
