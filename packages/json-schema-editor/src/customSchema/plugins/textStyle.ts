import { registerSchema } from '$core/registry';
import { buildPropsSchema, EDITABLE_PROPS } from '$core/schema';
import {
  textFields,
  defaultTextFields,
} from '../../../../../shared/reportStyleFields';

registerSchema({
  type: 'text-style',
  label: '字体与文本样式',
  isContainer: false,
  defaultSchema: {
    type: 'text-style',
    title: '字体与文本样式',
    fields: defaultTextFields,
  },
  propsSchema: buildPropsSchema({
    readOnly: EDITABLE_PROPS.readOnly,
    fields: {
      type: 'checkboxes',
      title: '可编辑子项',
      default: defaultTextFields,
      options: textFields.map(({ key, label }) => ({ label, value: key })),
    },
  }),
});
