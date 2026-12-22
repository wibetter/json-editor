/*
 * 注册数值滑块字段，提供最小值、最大值、步长和默认数值的设置。
 */

import { TypeDataList } from '@wibetter/json-utils';
import { registerSchema } from '$core/registry';
import { buildPropsSchema, EDITABLE_PROPS } from '$core/schema';

/** 边界和默认值都通过数字输入编辑，允许配置跨零区间。步长可以取小数，区间与步长的组合由滑块在渲染时校验。 */
registerSchema({
  type: 'slider',
  label: '数值滑块',
  isContainer: false,
  defaultSchema: TypeDataList.slider,
  propsSchema: buildPropsSchema({
    readOnly: EDITABLE_PROPS.readOnly,
    minimum: {
      type: 'number',
      title: '最小值',
      minimum: -Number.MAX_SAFE_INTEGER,
      maximum: Number.MAX_SAFE_INTEGER,
    },
    maximum: {
      type: 'number',
      title: '最大值',
      minimum: -Number.MAX_SAFE_INTEGER,
      maximum: Number.MAX_SAFE_INTEGER,
    },
    step: { type: 'number', title: '步长', description: '正数，支持小数' },
    default: {
      type: 'number',
      title: '默认值',
      minimum: -Number.MAX_SAFE_INTEGER,
      maximum: Number.MAX_SAFE_INTEGER,
    },
  }),
});
