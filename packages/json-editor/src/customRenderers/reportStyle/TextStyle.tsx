import * as React from 'react';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import {
  textFields,
  defaultTextFields,
} from '../../../../../shared/reportStyleFields';
import { Field, useField } from './Field';
import { StyleFields } from './StyleFields';

function TextStyle(props: BaseRendererProps) {
  const { value, patch } = useField(props);
  const { fields, readOnly } = props.targetJsonSchema;
  const visible = Array.isArray(fields) ? fields : defaultTextFields;
  return (
    <Field {...props}>
      <StyleFields
        fields={textFields.filter((field) => visible.includes(field.key))}
        value={value}
        readOnly={readOnly}
        onEdit={patch}
      />
    </Field>
  );
}
registerRenderer({ type: 'text-style', component: TextStyle });
