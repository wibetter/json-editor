/*
 * 根据 JSON 样本推断字段类型，复制相应模板并递归生成对象属性和数组元素的 Schema。
 */

import { objClone } from '$utils/index';
import { TypeDataList } from '$data/TypeDataList';
import {
  isURL,
  isColor,
  isNumber,
  isBoolean,
  isDateStr,
  isDateTimeStr,
  isTimeStr,
  isArray,
  isSelect,
  isObject,
} from '$utils/typeof';

/** 只读选择基础类型模板。仅输出到结果的模板才需要单独复制。 */
function baseTemplate(data: any) {
  if (data === null) return { type: 'json', default: null };
  if (isBoolean(data)) return TypeDataList.boolean;
  if (isNumber(data)) return TypeDataList.number;
  if (isURL(data)) return TypeDataList.url;
  if (isDateStr(data)) return TypeDataList.date;
  if (isDateTimeStr(data)) return TypeDataList['date-time'];
  if (isTimeStr(data)) return TypeDataList.time;
  if (isColor(data)) return TypeDataList.color;
  return data?.length > 30 ? TypeDataList.textarea : TypeDataList.input;
}

/**
 * 比较数组行时只读模板。生成编辑结果时每个字段分别复制，避免同类型的兄弟字段联动。
 * properties、options、items 由样本重新生成，不复制模板里将被替换的内容。
 */
function inferSchema(data: any, isolate: boolean): FieldSchema {
  if (isObject(data)) {
    const { properties, ...template } = TypeDataList['empty-object'];
    const keys = Object.keys(data);
    return {
      ...(isolate ? objClone(template) : template),
      propertyOrder: keys,
      properties: Object.fromEntries(
        keys.map((key) => [key, inferSchema(data[key], isolate)]),
      ),
    };
  }
  if (!isArray(data)) {
    const template = baseTemplate(data);
    return isolate ? objClone(template) : template;
  }
  if (!data.length) {
    const template = TypeDataList['empty-array'];
    return isolate ? objClone(template) : template;
  }
  if (isSelect(data)) {
    const { options, ...template } = TypeDataList.select;
    return {
      ...(isolate ? objClone(template) : template),
      multiple: true,
      options: Array.from(new Set<string>(data), (value) => ({
        label: value,
        value,
      })),
    };
  }

  const item = inferSchema(data[0], isolate);
  // 结构不同的行不能共用首行模板，保留整份原始数组供 JSON 控件编辑。
  if (data.length > 1) {
    const shape = JSON.stringify(item);
    for (let index = 1; index < data.length; index++) {
      if (JSON.stringify(inferSchema(data[index], false)) !== shape) {
        return {
          type: 'json',
          jsonKind: 'array',
          title: '数组 JSON',
          default: [],
        };
      }
    }
  }
  const { items, ...template } = TypeDataList['empty-array'];
  return { ...(isolate ? objClone(template) : template), items: item };
}

/**
 * 根据jsonData生成一份对应的jsonSchema
 * */
export type JSONValue =
  string | number | boolean | null | JSONValue[] | { [key: string]: JSONValue };

export interface FieldSchema {
  type: string;
  title?: string;
  default?: unknown;
  [option: string]: unknown;
}

export type InferredSchema<T> = FieldSchema &
  (T extends readonly (infer Item)[]
    ? | { type: 'array'; items: InferredSchema<Item> }
      | { type: 'select'; multiple: true }
      | { type: 'json'; jsonKind: 'array' }
    : T extends object
      ? {
          type: 'object';
          properties: { [K in keyof T]: InferredSchema<T[K]> };
          propertyOrder: string[];
        }
      : T extends number
        ? { type: 'number' }
        : T extends boolean
          ? { type: 'boolean' }
          : T extends null
            ? { type: 'json'; default: null }
            : {
                type:
                  | 'input'
                  | 'textarea'
                  | 'url'
                  | 'color'
                  | 'date'
                  | 'date-time'
                  | 'time';
              });

export function json2schema<T>(jsonData: T): InferredSchema<T>;
export function json2schema(jsonData: any) {
  return inferSchema(jsonData, true);
}
