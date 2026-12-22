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

/**
 * 基础类型的jsonData转schema
 * 备注：目前可转换Boolean、Number、URL、Date、DateTime、Time、color、json类型
 * 无法识别的长文本使用 textarea，其余普通文本和数字字符串使用 input。
 * */
function baseJson2Schema(jsonData: any) {
  if (jsonData === null) return { type: 'json', default: null };
  let curJsonSchema = '';
  if (isBoolean(jsonData)) {
    // 1、Boolean类型
    curJsonSchema = objClone(TypeDataList.boolean);
  } else if (isNumber(jsonData)) {
    // 2、Number类型
    curJsonSchema = objClone(TypeDataList.number);
  } else if (isURL(jsonData)) {
    // 3、URL类型
    curJsonSchema = objClone(TypeDataList.url);
  } else if (isDateStr(jsonData)) {
    // 4、Date类型
    curJsonSchema = objClone(TypeDataList.date);
  } else if (isDateTimeStr(jsonData)) {
    // 5、DateTime类型
    curJsonSchema = objClone(TypeDataList['date-time']);
  } else if (isTimeStr(jsonData)) {
    // 6、Time类型
    curJsonSchema = objClone(TypeDataList.time);
  } else if (isColor(jsonData)) {
    // 7、Color类型
    curJsonSchema = objClone(TypeDataList.color);
  } else {
    curJsonSchema = objClone(
      jsonData?.length > 30 ? TypeDataList.textarea : TypeDataList.input,
    );
  }
  return curJsonSchema;
}

/**
 * Object类型的jsonData转schema
 * 逐项保留样本中的业务键。
 * */
function objectJson2Schema(jsonData: any) {
  let curJsonSchema: any = {};
  if (isObject(jsonData)) {
    const properties = Object.keys(jsonData);
    curJsonSchema = objClone(TypeDataList['empty-object']);
    curJsonSchema.propertyOrder = properties;
    curJsonSchema.properties = Object.fromEntries(
      properties.map((key) => [key, json2schema(jsonData[key])]),
    );
  }
  return curJsonSchema;
}

/**
 * Array类型的jsonData转schema
 * 非空字符串数组去重后生成多选项，其他非空数组用首个元素推断 items。
 * */
function arrayJson2Schema(jsonData: any) {
  if (jsonData.length && isSelect(jsonData)) {
    const schema = objClone(TypeDataList.select);
    schema.multiple = true;
    schema.options = Array.from(new Set<string>(jsonData), (value) => ({
      label: value,
      value,
    }));
    return schema;
  }
  const schema = objClone(TypeDataList['empty-array']);
  if (jsonData.length) {
    const item: any = json2schema(jsonData[0]);
    // 缺字段、类型冲突和不同的嵌套结构都不能安全地套用首行模板。
    const shape = JSON.stringify(item);
    if (
      jsonData.some(
        (row: any, index: number) =>
          index > 0 && JSON.stringify(json2schema(row)) !== shape,
      )
    ) {
      return {
        type: 'json',
        jsonKind: 'array',
        title: '数组 JSON',
        default: [],
      };
    }
    schema.items = item;
  }
  return schema;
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
  let curJsonSchema = {};
  if (jsonData && isObject(jsonData)) {
    curJsonSchema = objectJson2Schema(jsonData);
  } else if (jsonData && isArray(jsonData)) {
    curJsonSchema = arrayJson2Schema(jsonData);
  } else {
    curJsonSchema = baseJson2Schema(jsonData);
  }
  return curJsonSchema;
}
