import * as React from 'react';
import { Select } from 'antd';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import type { ReportStyleField } from '@wibetter/json-utils';
import { Field, useField, withProperty } from '$components/Field';
import { StyleFields } from './StyleFields';

const sides = ['top', 'right', 'bottom', 'left'];
const lineStyles = [
  { label: '实线', value: 'solid' },
  { label: '虚线', value: 'dashed' },
  { label: '点线', value: 'dotted' },
];
const chartFields: ReportStyleField[] = [
  { key: 'borderWidth', label: '宽度', kind: 'number', min: 0 },
  { key: 'borderType', label: '线型', kind: 'select', options: lineStyles },
  { key: 'borderColor', label: '颜色', kind: 'color' },
];
const themeFields: ReportStyleField[] = [
  { key: 'width', label: '宽度', kind: 'text', placeholder: '例如 1px' },
  {
    key: 'style',
    label: '线型',
    kind: 'select',
    options: [
      ...lineStyles,
      { label: '双线', value: 'double' },
      { label: '无', value: 'none' },
    ],
  },
  { key: 'color', label: '颜色', kind: 'color' },
];

/**
 * 报表描边直接编辑 borderWidth、borderType、borderColor。容器主题按方向保存属性，
 * 例如 top-border-width；方向选择只决定这次读取和更新哪些键。
 */
function Border(props: BaseRendererProps) {
  const { value, update, patch } = useField(props);
  const [side, setSide] = React.useState('all');
  const { borderMode, readOnly } = props.targetJsonSchema;
  if (borderMode !== 'theme')
    return (
      <Field {...props}>
        <StyleFields
          fields={chartFields}
          value={value}
          readOnly={readOnly}
          onEdit={patch}
        />
      </Field>
    );
  const selected = side === 'all' ? sides : [side];
  // “全部”模式逐项比较四边。只有四边相同的宽度、线型或颜色才回显为公共值。
  const common: Record<string, unknown> = {};
  themeFields.forEach(({ key }) => {
    const values = selected.map((s) => value?.[s + '-border-' + key]);
    if (values.every((v) => v === values[0])) common[key] = values[0];
  });
  return (
    <Field {...props}>
      <Select
        aria-label="边框方向"
        value={side}
        onChange={setSide}
        options={[
          { label: '全部', value: 'all' },
          { label: '上边', value: 'top' },
          { label: '右边', value: 'right' },
          { label: '下边', value: 'bottom' },
          { label: '左边', value: 'left' },
        ]}
      />
      <StyleFields
        fields={themeFields}
        value={common}
        readOnly={readOnly}
        onEdit={(key, next) => {
          // 先合并选中方向的补丁再提交一次，保留未选方向以及本次未编辑的属性。
          update((current) =>
            selected.reduce(
              (obj, s) => withProperty(obj, s + '-border-' + key, next),
              current,
            ),
          );
        }}
      />
    </Field>
  );
}
registerRenderer({ type: 'border', component: Border });
