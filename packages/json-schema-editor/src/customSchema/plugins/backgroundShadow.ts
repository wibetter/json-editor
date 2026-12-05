import { registerSchema } from '$core/registry';
import { buildPropsSchema, EDITABLE_PROPS } from '$core/schema';

registerSchema({
  type: 'background-shadow',
  label: '背景与阴影',
  isContainer: false,
  defaultSchema: {
    type: 'background-shadow',
    title: '背景与阴影',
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
        { label: '容器主题（themeCss）', value: 'theme' },
        { label: '图表样式', value: 'chart' },
        { label: '自定义 CSS（wrapperCustomStyle）', value: 'custom-css' },
      ],
    },
    themeClass: {
      type: 'input',
      title: '主题类名',
      default: 'baseControlClassName',
      onShow: 'styleMode === "theme"',
    },
  }),
});
