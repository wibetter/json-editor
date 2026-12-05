import * as React from 'react';
import { Radio } from 'antd';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import type { StyleField } from '../../../../../shared/reportStyleFields';
import { Field, useField } from './Field';
import { StyleFields } from './StyleFields';

const uniform: StyleField[] = [
  { key: 'radius', label: '圆角', kind: 'length' },
];
const corners: StyleField[] = [
  { key: 'top-left-border-radius', label: '左上', kind: 'length' },
  { key: 'top-right-border-radius', label: '右上', kind: 'length' },
  { key: 'bottom-right-border-radius', label: '右下', kind: 'length' },
  { key: 'bottom-left-border-radius', label: '左下', kind: 'length' },
];

function BorderRadius(props: BaseRendererProps) {
  const { value, save, patch } = useField(props);
  const separate =
    value != null && typeof value === 'object' && !Array.isArray(value);
  const readOnly = props.targetJsonSchema.readOnly;
  return (
    <Field {...props}>
      <Radio.Group
        aria-label="圆角设置方式"
        value={separate}
        disabled={readOnly}
        onChange={(event) => {
          if (event.target.value) {
            const expanded: Record<string, string | number> = {};
            corners.forEach(({ key }) => {
              expanded[key] = value ?? 0;
            });
            save(expanded);
          } else {
            save(value[corners[0].key] ?? 0);
          }
        }}
      >
        <Radio.Button value={false}>统一圆角</Radio.Button>
        <Radio.Button value={true}>独立四角</Radio.Button>
      </Radio.Group>
      <StyleFields
        fields={separate ? corners : uniform}
        value={separate ? value : { radius: value }}
        readOnly={readOnly}
        onEdit={(key, next) => {
          if (separate) patch(key, next);
          else save(next ?? '');
        }}
      />
    </Field>
  );
}
registerRenderer({ type: 'border-radius', component: BorderRadius });
