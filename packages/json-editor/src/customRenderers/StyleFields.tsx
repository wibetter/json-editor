import * as React from 'react';
import { ColorPicker, Input, InputNumber, Select } from 'antd';
import { observer } from 'mobx-react';
import type { ReportStyleField } from '@wibetter/json-utils';
import './StyleFields.scss';

interface Props {
  fields: ReportStyleField[];
  value: Record<string, any>;
  readOnly?: boolean;
  onEdit: (key: string, value: string | number | undefined) => void;
}

/** 长度在失焦时提交，允许输入小数和 CSS 单位。纯数字沿用数值格式，清空交由宿主决定如何保存。 */
export function StyleLengthInput({
  value,
  onCommit,
  ...props
}: Pick<
  React.InputHTMLAttributes<HTMLInputElement>,
  'aria-label' | 'placeholder' | 'disabled'
> & {
  value?: number | string;
  onCommit: (value: number | string) => void;
}) {
  const text = String(value ?? '');
  return (
    <Input
      {...props}
      key={text}
      defaultValue={text}
      onPressEnter={(event) => event.currentTarget.blur()}
      onBlur={(event) => {
        const next = event.target.value.trim();
        if (next !== text)
          onCommit(/^\d+(?:\.\d+)?$/.test(next) ? Number(next) : next);
      }}
    />
  );
}

/**
 * 按字段定义把同一个样式对象映射成输入行。单次编辑只传递对应的 key 和新值，
 * 父控件决定写入一个属性、四条边，或当前交互状态的主题对象。
 */
export const StyleFields = observer(function StyleFields({
  fields,
  value,
  readOnly,
  onEdit,
}: Props) {
  return (
    <div className="je-report-style-fields">
      {fields.map((field) => {
        const current = value?.[field.key];
        // 清空控件表示删除该属性，让主题默认值重新生效。零宽度、零圆角等数值仍须保存。
        const change = (next: string | number | null | undefined) =>
          onEdit(field.key, next === '' || next == null ? undefined : next);
        const common = { disabled: readOnly, 'aria-label': field.label };
        let control: React.ReactNode;
        if (field.kind === 'number') {
          control = (
            <InputNumber
              {...common}
              value={current ?? null}
              min={field.min}
              onChange={change}
            />
          );
        } else if (field.kind === 'length') {
          control = (
            <StyleLengthInput
              {...common}
              value={current}
              placeholder={field.placeholder}
              onCommit={change}
            />
          );
        } else if (field.kind === 'select') {
          control = (
            <Select
              {...common}
              value={current}
              allowClear
              options={field.options}
              onChange={change}
            />
          );
        } else {
          const input = (
            <Input
              {...common}
              value={current ?? ''}
              placeholder={field.placeholder}
              onChange={(event) => change(event.target.value)}
            />
          );
          // 色板写入 RGB 字符串，旁边的文本框也允许直接输入 var(--token) 等 CSS 颜色表达式。
          control =
            field.kind === 'color' ? (
              <div className="je-report-color">
                <ColorPicker
                  disabled={readOnly}
                  value={current || null}
                  onChangeComplete={(color) => change(color.toRgbString())}
                />
                {input}
              </div>
            ) : (
              input
            );
        }
        return (
          <div key={field.key} className="je-report-style-row">
            <span>{field.label}</span>
            {control}
          </div>
        );
      })}
    </div>
  );
});
