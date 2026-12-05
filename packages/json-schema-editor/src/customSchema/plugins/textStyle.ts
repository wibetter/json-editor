import { registerSchema } from '$core/registry';
import { buildPropsSchema, EDITABLE_PROPS } from '$core/schema';
import {
  reportTextFields,
  defaultReportTextFields,
} from '@wibetter/json-utils';

/** fields 保存子项键名。高级面板的复选项和表单渲染器共用属性清单，修改可见子项时可保留原对象中的其他样式。 */
registerSchema({
  type: 'text-style',
  label: '字体与文本样式',
  isContainer: false,
  defaultSchema: {
    type: 'text-style',
    title: '字体与文本样式',
    fields: defaultReportTextFields,
  },
  propsSchema: buildPropsSchema({
    readOnly: EDITABLE_PROPS.readOnly,
    fields: {
      type: 'checkboxes',
      title: '可编辑子项',
      default: defaultReportTextFields,
      options: reportTextFields.map(({ key, label }) => ({
        label,
        value: key,
      })),
    },
  }),
});
