import * as React from 'react';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import {
  reportTextFields,
  defaultReportTextFields,
} from '@wibetter/json-utils';
import { Field, useField } from './Field';
import { StyleFields } from './StyleFields';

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
