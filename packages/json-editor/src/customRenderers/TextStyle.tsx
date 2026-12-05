import * as React from 'react';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import {
  reportTextFields,
  defaultReportTextFields,
} from '@wibetter/json-utils';
import { Field, useField } from '$components/Field';
import { StyleFields } from './StyleFields';

/**
 * fields 选择面板开放的文本属性，字段定义决定输入类型和展示顺序。显式的空数组表示隐藏全部子项。
 * 修改时只写回当前字段，因此裁剪面板不会丢失其他字体和自定义样式。
 */
function TextStyle(props: BaseRendererProps) {
  const { value, patch } = useField(props);
  const { fields, readOnly } = props.targetJsonSchema;
  const visible = Array.isArray(fields) ? fields : defaultReportTextFields;
  const editableFields = reportTextFields
    .filter((field) => visible.includes(field.key))
    .map((field) => {
      // 早期报表使用 CSS 拼写，沿用已有键以便直接回写。
      if (
        field.key === 'fontFamily' &&
        value?.fontFamily == null &&
        value?.['font-family'] != null
      ) {
        return { ...field, key: 'font-family' };
      }
      return field;
    });
  return (
    <Field {...props}>
      <StyleFields
        fields={editableFields}
        value={value}
        readOnly={readOnly}
        onEdit={patch}
      />
    </Field>
  );
}
registerRenderer({ type: 'text-style', component: TextStyle });
