/*
 * 按样式字段定义生成数字、长度、选项、文本和颜色输入行。
 * 将修改的属性名与新值交给父控件，由父控件决定具体写入位置。
 */

import * as React from 'react';
import ThemeColorPicker from '$components/ThemeColorPicker';
import { Input, InputNumber, Select } from 'antd';
import { observer } from 'mobx-react';
import type { ReportStyleField } from '@wibetter/json-utils';
import './index.scss';

interface Props {
  fields: ReportStyleField[];
  value: Record<string, any>;
  readOnly?: boolean;
  /** 提交单个样式键及其新值，undefined 表示清除该属性。 */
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
  /** 失焦且文本有变化时提交，保留带单位的字符串。 */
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
          // 色板和文本框共用同一份 CSS 值，保留主题变量及自定义表达式。
          control =
            field.kind === 'color' ? (
              <div className="je-report-color">
                <ThemeColorPicker
                  label={'选择' + field.label}
                  disabled={readOnly}
                  value={current}
                  onChange={change}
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
