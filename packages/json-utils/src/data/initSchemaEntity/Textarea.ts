/*
 * 提供多行文本字段模板，预留默认内容、说明与输入提示。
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

export const initTextareaData = {
  type: 'textarea',
  title: '多行文本框',
  default: '', // 默认值
  description: '', // 字段项的说明和描述
  placeholder: '', // 输入提示
};
