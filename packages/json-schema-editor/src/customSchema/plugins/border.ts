import { registerSchema } from '$core/registry';
import { buildPropsSchema, EDITABLE_PROPS } from '$core/schema';

registerSchema({
  type: 'border',
  label: '边框',
  isContainer: false,
  defaultSchema: { type: 'border', title: '边框', borderMode: 'chart' },
  propsSchema: buildPropsSchema({
    readOnly: EDITABLE_PROPS.readOnly,
    bindToParent: {
      type: 'boolean',
      title: '写入同层字段',
      description: '将此控件作为对象中的配置组，直接读写同层的报表字段',
      onShow: 'borderMode !== "theme"',
    },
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
