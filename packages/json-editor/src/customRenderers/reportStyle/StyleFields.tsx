import * as React from 'react';
import { ColorPicker, Input, InputNumber, Select } from 'antd';
import { observer } from 'mobx-react';
import type { ReportStyleField } from '@wibetter/json-utils';
import './style.scss';

interface Props {
  fields: ReportStyleField[];
  value: Record<string, any>;
  readOnly?: boolean;
  onEdit: (key: string, value: string | number | undefined) => void;
}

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
            <Input
              {...common}
              key={String(current ?? '')}
              defaultValue={current ?? ''}
              placeholder={field.placeholder}
              onPressEnter={(event) => event.currentTarget.blur()}
              onBlur={(event) => {
                const text = event.target.value.trim();
                if (text !== String(current ?? ''))
                  change(/^\d+(?:\.\d+)?$/.test(text) ? Number(text) : text);
              }}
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
