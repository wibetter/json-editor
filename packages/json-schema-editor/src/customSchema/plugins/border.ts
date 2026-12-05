import { registerSchema } from '$core/registry';
import { buildPropsSchema, EDITABLE_PROPS } from '$core/schema';

registerSchema({
  type: 'border',
  label: '边框',
  isContainer: false,
  defaultSchema: { type: 'border', title: '边框', borderMode: 'chart' },
  propsSchema: buildPropsSchema({
    readOnly: EDITABLE_PROPS.readOnly,
    borderMode: {
      type: 'select',
      title: '边框格式',
      default: 'chart',
      options: [
        { label: '报表描边', value: 'chart' },
        { label: '容器四边', value: 'theme' },
      ],
    },
  }),
});
