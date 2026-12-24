import isEqual from 'lodash/isEqual';
import { evalExpression, type FormulaOptions } from '../../formula';
import type { EventActionField, EventActionOption } from './catalog';

/** 动作参数复用表单的 object、properties、items 和 onShow 协议。 */
export interface ActionParameterSchema {
  type:
    | 'object'
    | 'array'
    | 'select'
    | 'input'
    | 'textarea'
    | 'number'
    | 'switch'
    | 'json'
    | 'value';
  title?: string;
  isRequired?: boolean;
  onShow?: string;
  options?: { label: string; value: unknown }[];
  /** 对字符串枚举忽略大小写匹配，保留已存值原文。 */
  ignoreCase?: boolean;
  properties?: Record<string, ActionParameterSchema>;
  propertyOrder?: string[];
  items?: ActionParameterSchema;
  default?: unknown;
  placeholder?: string;
  /** 允许保存已有的地址简写。 */
  allowText?: boolean;
  rows?: number;
}

export interface ValueDraft {
  source: string;
  json: boolean;
  /** 默认值仅用于展示，用户选用或修改后才写入。 */
  unset?: boolean;
  template?: boolean;
  children?: Record<string, ValueDraft>;
  items?: ValueDraft[];
}

export function valueDraft(value: unknown = ''): ValueDraft {
  return typeof value === 'string'
    ? { source: value, json: false }
    : { source: JSON.stringify(value, null, 2), json: true };
}

export function asField(
  name: string,
  schema: ActionParameterSchema,
): EventActionField {
  const { type, title, isRequired, ...rest } = schema;
  return {
    ...rest,
    name,
    label: title || name,
    required: isRequired,
    type:
      type === 'switch'
        ? 'boolean'
        : type === 'input' || type === 'textarea'
          ? 'text'
          : type,
  };
}

export function properties(
  schema: Pick<ActionParameterSchema, 'properties' | 'propertyOrder'>,
) {
  const fields = schema.properties ?? {};
  // 发布构建按数组处理展开语法，Set 必须显式转为数组。
  return Array.from(
    new Set([...(schema.propertyOrder ?? []), ...Object.keys(fields)]),
  )
    .filter((name) => Object.prototype.hasOwnProperty.call(fields, name))
    .map((name) => asField(name, fields[name]));
}

export function fieldsFor(option: EventActionOption) {
  return option.schemaData
    ? properties(option.schemaData)
    : (option.fields ?? []);
}

const record = (value: unknown): value is Record<string, unknown> =>
  !!value && typeof value === 'object' && !Array.isArray(value);

export function openField(
  field: EventActionField,
  stored?: unknown,
): ValueDraft {
  const value = stored === undefined ? field.default : stored;
  const draft = valueDraft(value);
  if (stored === undefined) draft.unset = true;
  if (field.type === 'object' && (value === undefined || record(value))) {
    draft.children = Object.fromEntries(
      properties(field).map((child) => [
        child.name,
        openField(child, value?.[child.name]),
      ]),
    );
  }
  if (field.type === 'array' && (value === undefined || Array.isArray(value))) {
    draft.items = (value ?? []).map((item: unknown) =>
      openField(asField('项', field.items!), item),
    );
  }
  if (field.type === 'json' && value === undefined) draft.json = true;
  return draft;
}

/** 对象只更新已声明的属性。数组子草稿随元素移动，保留每一项的未展示数据。 */
export function readValue(
  draft: ValueDraft,
  path: string,
  preview = false,
): unknown {
  if (draft.unset && (!preview || !draft.source)) return undefined;
  if (draft.items)
    return draft.items.map((item, i) =>
      readValue(item, path + '[' + i + ']', preview),
    );
  let value: unknown = draft.source;
  if (draft.json) {
    try {
      value = JSON.parse(draft.source);
    } catch {
      if (preview) return undefined;
      throw Error(path + ' 需要有效的 JSON');
    }
  }
  if (draft.children)
    return readFields(
      draft.children,
      record(value) ? value : {},
      path,
      preview,
    );
  return value;
}

export function readFields(
  values: Record<string, ValueDraft>,
  initial: Record<string, unknown>,
  path: string,
  preview = false,
) {
  const args = { ...initial };
  for (const [name, draft] of Object.entries(values)) {
    const value = readValue(draft, path + '.' + name, preview);
    if (value === undefined && !preview) delete args[name];
    else args[name] = value;
  }
  return args;
}

export function optionIndex(field: EventActionField, value: unknown) {
  return (
    field.options?.findIndex((item) =>
      field.ignoreCase &&
      typeof item.value === 'string' &&
      typeof value === 'string'
        ? item.value.toLowerCase() === value.toLowerCase()
        : isEqual(item.value, value),
    ) ?? -1
  );
}

export function visible(
  field: EventActionField,
  scope: Record<string, unknown>,
  options?: FormulaOptions,
) {
  return !field.onShow || !!evalExpression(field.onShow, scope, options);
}

export function validateFields(
  fields: EventActionField[],
  args: Record<string, unknown>,
  path = 'args',
  options?: FormulaOptions,
) {
  const scope = { ...args };
  for (const field of fields)
    if (scope[field.name] === undefined) scope[field.name] = field.default;
  for (const field of fields) {
    if (!visible(field, scope, options)) continue;
    checkValue(field, args[field.name], path + '.' + field.name, options);
  }
}

function checkValue(
  field: EventActionField,
  value: unknown,
  path: string,
  options?: FormulaOptions,
) {
  if (
    value === undefined ||
    value === null ||
    (typeof value === 'string' && !value.trim())
  ) {
    if (field.required) throw Error(path + ' 请填写' + field.label);
    return;
  }
  // 模板的类型由宿主运行时决定，保存时统一校验其中的表达式。
  if (typeof value === 'string' && value.includes('${')) return;
  if (field.type === 'select' && optionIndex(field, value) < 0)
    throw Error(path + ' 请选择有效的' + field.label);
  if (field.type === 'number' && !Number.isFinite(value))
    throw Error(path + ' 需要数字');
  if (field.type === 'boolean' && typeof value !== 'boolean')
    throw Error(path + ' 需要布尔值');
  if (field.type === 'object') {
    if (field.allowText && typeof value === 'string') return;
    if (!record(value)) throw Error(path + ' 需要对象');
    validateFields(properties(field), value, path, options);
  }
  if (field.type === 'array') {
    if (!Array.isArray(value)) throw Error(path + ' 需要数组');
    if (field.required && !value.length)
      throw Error(path + ' 请添加' + field.label);
    value.forEach((item, i) =>
      checkValue(
        asField('项', field.items!),
        item,
        path + '[' + i + ']',
        options,
      ),
    );
  }
}
