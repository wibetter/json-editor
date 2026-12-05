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
