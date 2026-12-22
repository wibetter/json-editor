/*
 * 定义数字输入字段的初始值与范围，默认值为 1，取值范围为 0 到 1000。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  type：用于标识字段项的UI展示类型（input、date、data-time、url、textarea 等）
 *  isRequired：是否是必填项
 *  default：默认值
 *  minimum：最小值
 *  maximum：最大值
 *  description：字段说明&描述
 *  readOnly：字段项可设置是否可编辑
 */

export const initNumberData = {
  type: 'number',
  title: '数量number',
  default: 1, // 默认值
  minimum: 0, // 在高级设置中配置
  maximum: 1000, // 在高级设置中配置
  description: '', // 字段项的说明和描述
};
