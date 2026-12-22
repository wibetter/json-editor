/*
 * 提供布尔开关的初始 Schema，新建字段时默认关闭。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  type：用于标识字段项的UI展示类型（input、date、data-time、url、textarea 等）
 *  isRequired：是否是必填项
 *  default：默认值
 *  description：字段说明&描述
 *  readOnly：字段项可设置是否可编辑
 */

export const initBooleanData = {
  type: 'boolean',
  title: '布尔值',
  default: false, // 默认值
  description: '', // 字段项的说明和描述
};
