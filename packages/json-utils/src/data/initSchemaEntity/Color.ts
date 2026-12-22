/*
 * 提供颜色选择字段的初始配置，默认值为白色的六位十六进制色值。
 *
 * 【字段属性说明】
 *  title：字段项的label值
 *  type：用于标识字段项的展示类型（input、date、data-time、url、textarea 等）
 *  isRequired：是否是必填项
 *  default：默认值
 *  description：字段说明&描述
 *  readOnly：字段项可设置是否可编辑
 */

export const initColorData = {
  type: 'color',
  title: '颜色color',
  default: '#ffffff', // 默认值
  description: '', // 字段项的说明和描述
};
