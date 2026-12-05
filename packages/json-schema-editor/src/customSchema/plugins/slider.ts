import { registerSchema } from '$core/registry';
import { buildPropsSchema, EDITABLE_PROPS } from '$core/schema';

registerSchema({
  type: 'slider',
  label: '数值滑块',
  isContainer: false,
  defaultSchema: {
    type: 'slider',
    title: '数值滑块',
    minimum: 0,
    maximum: 100,
    step: 1,
    default: 0,
  },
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
