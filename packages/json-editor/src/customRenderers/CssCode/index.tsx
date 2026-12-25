import * as React from 'react';
import { Field, useField } from '$components/Field';
import type { BaseRendererProps } from '$types/index';
import { formatCustomCss } from '$utils/customCss';
import CssEditor from './CssEditor';

/** 按当前字段路径读写整个样式对象。放大时保持原编辑区和弹窗使用同一份草稿。 */
export default function CssCode(props: BaseRendererProps) {
  const { value, save } = useField(props);
  const { placeholder } = props.targetJsonSchema;
  const readOnly = !!(props.targetJsonSchema.readOnly || props.isReadOnly);
  const [expanded, setExpanded] = React.useState(false);
  return (
    <Field {...props} fieldClassName="je-fluid-field">
      <CssEditor
        key={props.keyRoute}
        source={formatCustomCss(value)}
        readOnly={readOnly}
        placeholder={placeholder}
        expanded={expanded}
        onExpandedChange={setExpanded}
        onChange={save}
      />
    </Field>
  );
}
