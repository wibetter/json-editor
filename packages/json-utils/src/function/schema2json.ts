/*
 * 按 Schema 生成表单数据，递归合并可复用的旧值、字段默认值及各控件的初始值。
 * 对表格选择、事件和样式等复合字段采用各自的保存规则。
 */

import { inputTableValue } from './inputTable';
import { themeBorderValue } from './themeBorder';
import { hasProperties, objClone } from '$utils/index';
import { isArray, isObject, isFunction } from '$utils/typeof';
import { initFlexStyleData } from '$data/index';
import { TypeDataList } from '$data/TypeDataList';
import { getDefaultOptionVal } from '$utils/jsonSchema';
import { editsParentStyle, isBorderType } from '$data/reportStyle';
import { getExpectType } from '$function/getExpectType';

/** 比较两个值是否同属数组、对象或其他值，补充 typeof 对容器类型的区分。 */
function isEqualByType(value1: any, value2: any) {
  return (
    isObject(value1) === isObject(value2) && isArray(value1) === isArray(value2)
  );
}

/** 优先复用类型兼容的旧值，按控件规则补充默认值，并保留自定义字段的原始数据。 */
function baseSchema2JsonData(jsonSchema: any, jsonData: any) {
  if (jsonSchema.type === 'json') {
    const accepts = (value: any) => {
      if (value === undefined || isFunction(value)) return false;
      if (jsonSchema.jsonKind === 'array') return isArray(value);
      if (jsonSchema.jsonKind === 'object') return isObject(value);
      return true;
    };
    if (accepts(jsonData)) return objClone(jsonData);
    const fallback = jsonSchema.default;
    if (typeof fallback === 'string') {
      try {
        const parsed = JSON.parse(fallback);
        if (accepts(parsed)) return parsed;
      } catch {
        /* 原生字符串 */
      }
    }
    return accepts(fallback)
      ? objClone(fallback)
      : jsonSchema.jsonKind === 'array'
        ? []
        : {};
  }
  if (
    jsonSchema.type === 'select' &&
    jsonSchema.withLabel &&
    jsonData !== undefined
  )
    return objClone(jsonData);
  if (jsonSchema.type === 'input-table') {
    return inputTableValue(jsonSchema, jsonData);
  }
  let curJsonData: any = undefined;
  let oldValue = jsonData;

  if (
    hasProperties(oldValue) &&
    hasProperties(jsonSchema.default) &&
    (typeof oldValue !== typeof jsonSchema.default ||
      !isEqualByType(oldValue, jsonSchema.default))
  ) {
    // 字段类型发生变化时使用新类型的默认值。
    oldValue = undefined;
  }
  // 已有值优先，保留 false、0 和空字符串。
  let curValue = hasProperties(oldValue) ? oldValue : jsonSchema.default;
  switch (jsonSchema.type) {
    case 'input-formula':
      // 公式只保存源码。显式清空的字符串也属于有效旧值，不能被默认公式覆盖。
      curJsonData =
        typeof jsonData === 'string'
          ? jsonData
          : typeof jsonSchema.default === 'string'
            ? jsonSchema.default
            : '';
      break;
    case 'select':
    case 'radio':
      curJsonData = curValue ?? getDefaultOptionVal(jsonSchema);
      break;
    case 'checkboxes':
      curJsonData = curValue ?? getDefaultOptionVal(jsonSchema, true);
      break;
    case 'color':
      if (curValue === '#fff' || curValue === '#FFF') {
        curValue = '#ffffff'; // 避免出现#fff类型的值，type=color不能识别
      }
      curJsonData = hasProperties(curValue) ? curValue : '#ffffff';
      break;
    case 'boolean':
      curJsonData = hasProperties(curValue) ? curValue : false;
      break;
    case 'border-radius': {
      // 统一圆角和四角对象都是合法旧值，不能因与 Schema 默认值类型不同而丢弃。
      const radius = jsonData ?? jsonSchema.default;
      if (isObject(radius)) return objClone(radius);
      return typeof radius === 'string' || Number.isFinite(radius) ? radius : 0;
    }
    case 'slider':
      // 已保存的有限数值优先，包括 0。新字段依次采用默认值、下界和 0，使纯类型声明也有可用的起点。
      return typeof jsonData === 'number' && Number.isFinite(jsonData)
        ? jsonData
        : (jsonSchema.default ?? jsonSchema.minimum ?? 0);
    case 'number':
      curJsonData = hasProperties(curValue) ? curValue : undefined;
      break;
    case 'quantity':
      const defaultUnit = jsonSchema.properties?.quantity?.default || 'px';
      // 根据 schema 的默认值生成初始字符串
      const defaultNum = jsonSchema.properties?.unit?.default ?? '';
      curJsonData =
        typeof curValue === 'string' ? curValue : `${defaultNum}${defaultUnit}`;
      break;
    default:
      // 自定义字段没有内置转换规则，插件缺失时也要保留宿主传入的原值。
      // Schema 的空字符串默认值不能覆盖对象、数组或显式传入的 null。
      if (
        jsonData !== undefined &&
        (jsonSchema.typeOn || isCustomField(jsonSchema.type))
      ) {
        return objClone(jsonData);
      }
      curJsonData = hasProperties(curValue) ? curValue : undefined;
  }
  return objClone(curJsonData);
}

/** 可由插件自行决定值结构的字段。评分和按钮组没有单独的内置模板。 */
function isCustomField(type: string) {
  return (
    !Object.prototype.hasOwnProperty.call(TypeDataList, type) &&
    getExpectType(type) === type &&
    type !== 'input-rate' &&
    type !== 'button-group-select'
  );
}

/** 按属性顺序递归生成对象。直接绑定父对象的面板保留同层数据，跳过面板自身的键。 */
function objectSchema2JsonData(jsonSchema: any, jsonData: any) {
  const { type, properties, propertyOrder } = jsonSchema;
  // 事件规则只来自组件实例。默认模板和新增行不应继承已有动作。
  if (type === 'event-action')
    return isObject(jsonData) ? objClone(jsonData) : {};

  const current = isObject(jsonData) ? jsonData : undefined;
  const defaults = isObject(jsonSchema.default)
    ? jsonSchema.default
    : undefined;
  const value = current ?? defaults;
  if (type === 'flex-style') {
    // 合并后只复制最终保留的值，避免重复处理被覆盖的默认样式。
    return objClone({ ...initFlexStyleData.default, ...defaults, ...current });
  }
  // 复合控件只编辑对象的一部分，保留未开放的属性和嵌套对象。
  if (
    type === 'date-range' ||
    type === 'text-style' ||
    isBorderType(type) ||
    type === 'background-style' ||
    type === 'css-code'
  ) {
    const styles = objClone(value ?? {});
    return isBorderType(type) && jsonSchema.borderMode === 'theme'
      ? themeBorderValue(styles)
      : styles;
  }
  if (
    (!current && defaults) ||
    (jsonSchema.isContainer === false && value && Object.keys(value).length)
  ) {
    return objClone(value);
  }
  if (!properties) return {};
  const order: string[] = propertyOrder ?? Object.keys(properties);
  const result: Record<string, any> = {};
  let keepParentStyle = false;
  for (const key of order) {
    if (!Object.prototype.hasOwnProperty.call(properties, key))
      throw new Error('propertyOrder 未找到字段 ' + key);
    const field = properties[key];
    if (editsParentStyle(field)) {
      keepParentStyle = true;
      continue;
    }
    result[key] = schema2json(field, current?.[key]);
  }
  // 虚拟面板直接编辑同层样式，额外属性只复制一次，跳过已经按 Schema 生成的字段。
  if (keepParentStyle && current) {
    for (const key of Object.keys(current)) {
      if (!Object.prototype.hasOwnProperty.call(result, key))
        result[key] = objClone(current[key]);
    }
  }
  return result;
}

/** 按 items 逐行合并已有数据或默认数组，保留显式空数组，未提供值时创建一个初始项。 */
function arraySchema2JsonData(jsonSchema: any, jsonData: any) {
  const items = jsonSchema.items ?? { type: 'object' };
  const rows = isArray(jsonData) ? jsonData : jsonSchema.default;
  if (isArray(rows)) return rows.map((row: any) => schema2json(items, row));
  const first = schema2json(items);
  // 避免保存嵌套列表时把 undefined 序列化成 null。
  return first === undefined ? [] : [first];
}

/** 声明值保留 CSS 单位，选择器和带块的 @ 规则可以继续嵌套。 */
export interface CssObject {
  [key: string]: string | number | CssObject;
}

/** 根据字段期望的值类型分派转换逻辑，将传入的数据与 Schema 合并。 */
export type SchemaValue<S> = S extends {
  type: 'object';
  properties: infer Props;
}
  ? { [K in keyof Props]: SchemaValue<Props[K]> }
  : S extends { type: 'array'; items: infer Item }
    ? SchemaValue<Item>[]
    : S extends { type: 'boolean' }
      ? boolean
      : S extends { type: 'number' | 'slider' }
        ? number | undefined
        : S extends {
              type:
                | 'input'
                | 'textarea'
                | 'url'
                | 'color'
                | 'date'
                | 'date-time'
                | 'time';
            }
          ? string | undefined
          : S extends { type: 'json'; jsonKind: 'array' }
            ? import('./json2schema').JSONValue[]
            : S extends { type: 'json' }
              ? import('./json2schema').JSONValue
              : S extends { type: 'select'; multiple: true }
                ? unknown[] | undefined
                : S extends { type: 'css-code' }
                  ? CssObject
                  : S extends { default: infer Default }
                    ? Default
                    : unknown;

export function schema2json<S extends { type: string }>(
  jsonSchema: S,
  jsonData?: unknown,
): SchemaValue<S>;
export function schema2json(jsonSchema: any, jsonData?: any): unknown {
  const type = getExpectType(jsonSchema.type);
  if (type === 'object') return objectSchema2JsonData(jsonSchema, jsonData);
  if (type === 'array') return arraySchema2JsonData(jsonSchema, jsonData);
  return baseSchema2JsonData(jsonSchema, jsonData);
}
