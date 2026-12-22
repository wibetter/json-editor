/*
 * 提供单行文本字段模板，以空字符串初始化内容、说明和输入提示。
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

export const initInputData = {
  title: '单文本框',
  type: 'input',
  default: '', // 默认值
  description: '', // 字段项的说明和描述
  placeholder: '', // 输入提示
};
