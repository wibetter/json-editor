import { registerSchema } from '$core/registry';
import { buildPropsSchema, EDITABLE_PROPS } from '$core/schema';

registerSchema({
  type: 'border-radius',
  label: '四角圆角',
  isContainer: false,
  defaultSchema: { type: 'border-radius', title: '四角圆角', default: 0 },
  propsSchema: buildPropsSchema({
    readOnly: EDITABLE_PROPS.readOnly,
    default: { type: 'border-radius', title: '默认圆角', default: 0 },
  }),
});
