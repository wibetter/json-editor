/*
 * 注册边框字段，配置主题四边或图表描边的编辑模式，以及是否读写父对象。
 */

import { registerSchema } from '$core/registry';
import { buildPropsSchema, EDITABLE_PROPS } from '$core/schema';

/** borderMode 决定使用报表的描边键，还是主题的分边键。只有报表描边可以和圆角、阴影共用同一父对象。 */
registerSchema({
  type: 'border',
  label: '边框样式',
  isContainer: false,
  defaultSchema: { type: 'border', title: '边框样式', borderMode: 'theme' },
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
