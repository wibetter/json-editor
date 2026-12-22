/*
 * 注册圆角字段，在高级配置中用圆角控件编辑默认值并设置只读状态。
 */

import { registerSchema } from '$core/registry';
import { buildPropsSchema, EDITABLE_PROPS } from '$core/schema';

/** 默认值本身也用圆角控件编辑。设计器可以保存统一数值、带单位字符串或四角对象，并把该形状传给表单。 */
registerSchema({
  type: 'border-radius',
  label: '圆角样式',
  isContainer: false,
  defaultSchema: { type: 'border-radius', title: '圆角样式', default: 0 },
  propsSchema: buildPropsSchema({
    readOnly: EDITABLE_PROPS.readOnly,
    default: { type: 'border-radius', title: '默认圆角', default: 0 },
  }),
});
