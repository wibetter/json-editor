/*
 * 定义内外边距与共用单位的初始配置，两个间距均从零开始，默认单位为 px。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  properties：存放所有的子字段数据内容
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  readOnly：字段项可设置是否可编辑
 *  required：指定必填子字段的键名
 *  propertyOrder：按序存放所有子字段的key值（排序功能）
 */

export const initPaddingMarginData = {
  type: 'padding-margin',
  title: '边距设置',
  isContainer: false,
  properties: {
    margin: {
      title: '外边距',
      type: 'input',
      default: '0', // 默认值为'0'：'0px 0px 0px 0px'；为'5px': '5px 5px 5px 5px'
      description: '',
    },
    padding: {
      title: '内边距',
      type: 'input',
      default: '0',
      description: '',
    },
    quantity: {
      type: 'select', // 选择列表
      default: 'px',
      options: [
        {
          label: 'px',
          value: 'px',
        },
        {
          label: 'rem',
          value: 'rem',
        },
        {
          label: 'em',
          value: 'em',
        },
        {
          label: '%',
          value: '%',
        },
      ],
      title: '单位类型',
    },
  },
  propertyOrder: ['margin', 'padding', 'quantity'],
};
