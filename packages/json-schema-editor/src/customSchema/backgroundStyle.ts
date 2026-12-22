/*
 * 注册背景与阴影字段，提供主题、图表和自定义 CSS 模式及写入同层字段的配置。
 */

import { registerSchema } from '$core/registry';
import { buildPropsSchema, EDITABLE_PROPS } from '$core/schema';

/** styleMode 选择数据协议。图表模式可以更新同层属性，容器模式直接编辑样式对象，自定义 CSS 模式编辑整个字段对象。 */
registerSchema({
  type: 'background-style',
  label: '背景与阴影样式',
  isContainer: false,
  defaultSchema: {
    type: 'background-style',
    title: '背景与阴影样式',
    styleMode: 'theme',
  },
  propsSchema: buildPropsSchema({
    readOnly: EDITABLE_PROPS.readOnly,
    bindToParent: {
      type: 'boolean',
      title: '写入同层字段',
      description: '将此控件作为对象中的配置组，直接读写同层的报表字段',
      onShow: 'styleMode === "chart"',
    },
    styleMode: {
      type: 'select',
      title: '样式用途',
      default: 'theme',
      options: [
        { label: '容器样式', value: 'theme' },
        { label: '图表样式', value: 'chart' },
        { label: '自定义 CSS（wrapperCustomStyle）', value: 'custom-css' },
      ],
    },
  }),
});
