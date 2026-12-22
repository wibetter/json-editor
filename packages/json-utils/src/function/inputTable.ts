/*
 * 为表格选择生成行标识，并将旧版单值或整行数据还原为单选对象或去重后的多选列表。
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
  // 初始化根字段时，编辑器也可能传入一个空对象。
  const value =
    data &&
    typeof data === 'object' &&
    !Array.isArray(data) &&
    getInputTableKey(data) === undefined
      ? schema.default
      : (data ?? schema.default);
  if (value == null) return multiple ? [] : undefined;
  const selected = new Map<InputTableKey, InputTableOption>();
  for (const item of Array.isArray(value) ? value : [value]) {
    if (item == null || item === '') continue;
    let option = item;
    if (typeof item !== 'object') {
      // 早期版本只保存取值字段。能对应候选行时补回整行，候选已移除时保留原值。
      const field = schema.valueField || 'value';
      option = (Array.isArray(schema.options) &&
        schema.options.find((row: any) => row?.[field] === item)) || {
        value: item,
      };
    }
    const key = getInputTableKey(option);
    if (key === undefined || selected.has(key)) continue;
    if (!multiple) return objClone(option);
    selected.set(key, option);
  }
  return multiple ? objClone(Array.from(selected.values())) : '';
}
