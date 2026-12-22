/*
 * 提供 JSON 内容字段的初始配置，用空对象的 JSON 文本作为默认值。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  isRequired：是否是必填项
 *  default：默认值
 *  description：字段说明&描述
 *  placeholder：输入提示
 *  readOnly：字段项可设置是否可编辑
 */

export const initJsonData = {
  title: 'json数据',
  type: 'json',
  default: '{}', // 默认值
  description: '', // 字段项的说明和描述
};
