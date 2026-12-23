/*
 * 为表格选择生成行标识，按行标识去重并隔离宿主数据。
 */

import { objClone } from '../utils/index';

export type InputTableKey = string | number | boolean;
export type InputTableOption = Record<string, any>;

/** 保留标识的原始类型，使 0、"0" 和 false 可以分别选中。 */
export function getInputTableKey(
  option: InputTableOption,
): InputTableKey | undefined {
  if (!option || typeof option !== 'object' || Array.isArray(option))
    return undefined;
  for (const field of ['key', 'value', 'label']) {
    const key = option[field];
    if (
      (typeof key === 'string' && key.trim() !== '') ||
      typeof key === 'boolean' ||
      Number.isFinite(key)
    )
      return key;
  }
  return undefined;
}

/** 单选和多选共用同一套还原规则。复制整行，避免修改表单时改到候选项或默认值。 */
export function inputTableValue(schema: any, data: any) {
  const multiple = schema.multiple === true;
  const value = data ?? schema.default;
  if (!multiple) {
    if (value == null) return undefined;
    return getInputTableKey(value) === undefined ? '' : objClone(value);
  }
  if (!Array.isArray(value)) return [];
  const selected = new Map<InputTableKey, InputTableOption>();
  for (const row of value) {
    const key = getInputTableKey(row);
    if (key !== undefined && !selected.has(key)) selected.set(key, row);
  }
  return objClone(Array.from(selected.values()));
}
