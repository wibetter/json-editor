import { TypeDataList } from '@wibetter/json-utils';
import { registerSchema } from '$core/registry';
import { buildPropsSchema, EDITABLE_PROPS } from '$core/schema';

/** 默认样式也用 CSS 编辑器维护，设计器和运行时保存同一种嵌套对象。 */
registerSchema({
  type: 'css-code',
  label: '自定义样式',
  isContainer: false,
  defaultSchema: TypeDataList['css-code'],
  propsSchema: buildPropsSchema({
    readOnly: EDITABLE_PROPS.readOnly,
    default: { type: 'css-code', title: '默认样式' },
    placeholder: { type: 'textarea', title: '输入提示' },
  }),
});
