import * as React from 'react';
import { Radio } from 'antd';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import type { ReportStyleField } from '@wibetter/json-utils';
import { Field, useField } from '$components/Field';
import { StyleFields } from './StyleFields';

const uniform: ReportStyleField[] = [
  { key: 'radius', label: '圆角', kind: 'length' },
];
const corners: ReportStyleField[] = [
  { key: 'top-left-border-radius', label: '左上', kind: 'length' },
  { key: 'top-right-border-radius', label: '右上', kind: 'length' },
  { key: 'bottom-right-border-radius', label: '右下', kind: 'length' },
  { key: 'bottom-left-border-radius', label: '左下', kind: 'length' },
];

/**
 * 由当前数据的形状决定模式，数字和带单位字符串使用统一输入框，四角对象使用独立输入框。
 * 模式本身无需另存到 JSON，已有单值或部分四角数据都可以直接载入。
 */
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
          // 展开时四角继承同一个值及单位，收拢时取左上角；缺值才回退为 0。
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
          // radius 仅是统一输入框的字段名。单值模式保存标量，独立模式只改动选中的角。
          if (separate) patch(key, next);
          else save(next ?? '');
        }}
      />
    </Field>
  );
}
registerRenderer({ type: 'border-radius', component: BorderRadius });
