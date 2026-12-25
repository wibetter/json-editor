import * as React from 'react';
import { Button, Tooltip } from 'antd';
import { ExpandAltOutlined } from '@ant-design/icons';
import { Field, useField } from '$components/Field';
import type { BaseRendererProps } from '$types/index';
import { formatCustomCss } from '$utils/customCss';
import CssEditor from './CssEditor';

/** 按当前字段路径读写整个样式对象。放大时保持原编辑区和弹窗使用同一份草稿。 */
export default function CssCode(props: BaseRendererProps) {
  const { value, save } = useField(props);
  const { placeholder } = props.targetJsonSchema;
  const readOnly = !!(props.targetJsonSchema.readOnly || props.isReadOnly);
  const action = readOnly ? '放大查看样式' : '放大编辑样式';
  const [expanded, setExpanded] = React.useState(false);
  return (
    <Field
      {...props}
      fieldClassName="je-fluid-field"
      titleAction={
        <Tooltip title={action}>
          <Button
            type="text"
            size="small"
            icon={<ExpandAltOutlined />}
            aria-label={action}
            aria-haspopup="dialog"
            onClick={() => setExpanded(true)}
          />
        </Tooltip>
      }
    >
      <CssEditor
        key={props.keyRoute}
        source={formatCustomCss(value)}
        readOnly={readOnly}
        placeholder={placeholder}
        expanded={expanded}
        onClose={() => setExpanded(false)}
        onChange={save}
      />
    </Field>
  );
}
