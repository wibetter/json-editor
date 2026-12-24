import * as React from 'react';
import { Button, InputNumber, Select, Switch } from 'antd';
import type { FormulaOptions } from '../../formula';
import type { VariableRow } from '$renderers/InputFormula/variables';
import type { EventActionField } from './catalog';
import {
  asField,
  openField,
  optionIndex,
  properties,
  readFields,
  readValue,
  valueDraft,
  visible,
  type ValueDraft,
} from './parameters';
import ValueInput from './ValueInput';

interface Context {
  formulaOptions?: FormulaOptions;
  eventName: string;
  variables: VariableRow[];
}

interface ParameterProps extends Context {
  field: EventActionField;
  value: ValueDraft;
  arrayItem?: boolean;
  onChange: (value: ValueDraft) => void;
}

export function ParameterFields({
  fields,
  values,
  onChange,
  ...context
}: Context & {
  fields: EventActionField[];
  values: Record<string, ValueDraft>;
  onChange: (name: string, value: ValueDraft) => void;
}) {
  const scope = readFields(values, {}, 'args', true);
  return (
    <>
      {fields.map(
        (field) =>
          visible(field, scope, context.formulaOptions) && (
            <Parameter
              key={field.name}
              {...context}
              field={field}
              value={values[field.name]}
              onChange={(value) => onChange(field.name, value)}
            />
          ),
      )}
    </>
  );
}

/** 只修改当前草稿。未设置的默认值可以显式采用，删除与清空文本分别处理。 */
function Parameter({
  field,
  value,
  onChange,
  arrayItem,
  ...context
}: ParameterProps) {
  const { label, type, required } = field;
  const { children, items } = value;
  const template =
    value.template || (!value.json && value.source.includes('${'));
  let control: React.ReactNode;
  if (children) {
    control = (
      <ParameterFields
        {...context}
        fields={properties(field)}
        values={children}
        onChange={(name, next) =>
          onChange({
            ...value,
            unset: false,
            children: { ...children, [name]: next },
          })
        }
      />
    );
  } else if (items) {
    const model = asField('项', field.items!);
    const update = (next: ValueDraft[]) =>
      onChange({ ...value, unset: false, items: next });
    control = (
      <>
        {items.map((item, i) => (
          <div key={i} className="je-parameter-item">
            <Parameter
              {...context}
              field={{ ...model, label: model.label + ' ' + (i + 1) }}
              value={item}
              arrayItem
              onChange={(next) =>
                update(items.map((old, j) => (i === j ? next : old)))
              }
            />
            <Button
              size="small"
              onClick={() => update(items.filter((_, j) => i !== j))}
            >
              移除第 {i + 1} 项
            </Button>
          </div>
        ))}
        <Button
          size="small"
          onClick={() =>
            update([
              ...items,
              openField(
                model,
                model.type === 'object'
                  ? {}
                  : model.type === 'array'
                    ? []
                    : (model.default ?? ''),
              ),
            ])
          }
        >
          添加{label}
        </Button>
      </>
    );
  } else if (type === 'boolean' && !template) {
    control = (
      <Switch
        aria-label={label}
        checked={value.source === 'true'}
        onChange={(checked) => onChange(valueDraft(checked))}
      />
    );
  } else if (type === 'number' && !template) {
    control = (
      <InputNumber
        aria-label={label}
        value={value.source ? Number(value.source) : null}
        onChange={(next) => onChange(valueDraft(next))}
      />
    );
  } else if (type === 'select' && !template) {
    const current = readValue(value, '', true);
    const index = optionIndex(field, current);
    control = (
      <Select
        aria-label={label}
        placeholder={field.placeholder || '请选择'}
        value={index < 0 ? value.source || undefined : index}
        options={field.options!.map(({ label }, i) => ({ label, value: i }))}
        onChange={(i) => onChange(valueDraft(field.options![Number(i)].value))}
      />
    );
  } else {
    control = (
      <ValueInput
        {...context}
        label={label}
        typed={type === 'value' || type === 'json'}
        value={value}
        rows={field.rows}
        placeholder={field.placeholder}
        onChange={(next) =>
          onChange(template ? { ...next, template: true } : next)
        }
      />
    );
  }
  return (
    <div className="je-action-line">
      <span className={required ? 'is-required' : undefined}>{label}</span>
      <div className="je-parameter">
        {control}
        <div className="je-parameter-tools">
          {value.unset && field.default !== undefined && (
            <Button
              type="link"
              size="small"
              aria-label={'采用默认值：' + label}
              onClick={() => onChange({ ...value, unset: false })}
            >
              采用默认值
            </Button>
          )}
          {!arrayItem && !value.unset && (
            <Button
              type="link"
              size="small"
              aria-label={'删除参数：' + label}
              onClick={() => onChange(openField(field))}
            >
              删除
            </Button>
          )}
          {['select', 'number', 'boolean', 'object', 'array'].includes(
            type ?? '',
          ) &&
            !template && (
              <Button
                type="link"
                size="small"
                aria-label={'使用模板：' + label}
                onClick={() =>
                  onChange({ ...valueDraft('${}'), template: true })
                }
              >
                使用模板
              </Button>
            )}
        </div>
      </div>
    </div>
  );
}
