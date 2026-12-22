/*
 * 按 Schema 生成表单数据，递归合并可复用的旧值、字段默认值及各控件的初始值。
 * 对表格选择、事件和样式等复合字段采用各自的保存规则。
 */

import { inputTableValue } from './inputTable';
import { themeBorderValue } from './themeBorder';
import { hasProperties, objClone } from '$utils/index';
// import { toJS } from 'mobx';
import { isArray, isObject, isFunction } from '$utils/typeof';
import { initFlexStyleData } from '$data/index';
import { TypeDataList } from '$data/TypeDataList';
import { getDefaultOptionVal, migrateTemplate } from '$utils/jsonSchema';
import { editsParentStyle, isBorderType } from '$data/reportStyle';
import { getExpectType } from '$function/getExpectType';

/** 比较两个值是否同属数组、对象或其他值，补充 typeof 对容器类型的区分。 */
function isEqualByType(value1: any, value2: any) {
  return (
    `${isObject(value1)}-${isArray(value1)}` ===
    `${isObject(value2)}-${isArray(value2)}`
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
    let fallback = jsonSchema.default;
    if (typeof fallback === 'string') {
      try {
        fallback = JSON.parse(fallback);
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
    // 表示当前数据类型发生变化，则丢弃旧版数据
    oldValue = undefined;
  }
  /** 旧版原有数值优先使用，其次在使用schema中定义的默认值 */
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
      curJsonData = hasProperties(curValue)
        ? curValue
        : `${defaultNum}${defaultUnit}`;
      break;
    default:
      // 自定义字段没有内置转换规则，插件缺失时也要保留宿主传入的原值。
      // 旧 Schema 的空字符串默认值不能覆盖对象、数组或显式传入的 null。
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
  jsonSchema = migrateTemplate(jsonSchema);
  let curJsonData: any = {};
  const curType = jsonSchema.type;
  if (isObject(jsonSchema) && getExpectType(jsonSchema.type) === 'object') {
    // 事件规则属于当前组件的数据。先于通用默认值逻辑返回，避免旧 Schema 的 default
    // 在初始化、清空或新增数组行时写入事件。深拷贝隔离宿主数据和各行的动作参数。
    if (curType === 'event-action') {
      return isObject(jsonData) ? objClone(jsonData) : {};
    }
    const jsonItem = jsonSchema;
    let oldValue = jsonData;
    if (
      hasProperties(oldValue) &&
      ((hasProperties(jsonItem.default) &&
        typeof oldValue !== typeof jsonSchema.default) ||
        !isObject(oldValue))
    ) {
      // 表示当前数据类型发生变化，则丢弃旧版数据
      oldValue = undefined;
    }
    /** 旧版原有数值优先使用，其次在使用schema中定义的默认值 */
    const curValue = hasProperties(oldValue) ? oldValue : jsonItem.default;

    if (curType === 'flex-style') {
      // 三个轴属性可分别声明默认值。原有样式可能还包含 gap 等字段，随对象一并保留。
      return {
        ...initFlexStyleData.default,
        ...(isObject(jsonItem.default) ? objClone(jsonItem.default) : {}),
        ...(isObject(oldValue) ? objClone(oldValue) : {}),
      };
    }

    // 日期范围和样式面板只编辑对象的一部分，保留未开放的属性和嵌套对象。
    if (
      curType === 'date-range' ||
      curType === 'text-style' ||
      isBorderType(curType) ||
      curType === 'background-style'
    ) {
      const value = isObject(curValue) ? objClone(curValue) : {};
      return isBorderType(curType) && jsonSchema.borderMode === 'theme'
        ? themeBorderValue(value)
        : value;
    }

    if (
      jsonSchema.isContainer === false &&
      curValue &&
      isObject(curValue) &&
      JSON.stringify(curValue) !== '{}'
    ) {
      curJsonData = objClone(curValue);
    } else if (
      oldValue === undefined &&
      jsonItem.default &&
      isObject(jsonItem.default)
    ) {
      curJsonData = objClone(jsonItem.default);
    } else if (jsonSchema.properties) {
      let curPropertyOrder = [];
      if (jsonSchema.propertyOrder) {
        curPropertyOrder = jsonSchema.propertyOrder;
        for (const key of curPropertyOrder) {
          if (!Object.prototype.hasOwnProperty.call(jsonSchema.properties, key))
            throw new Error('propertyOrder 未找到字段 ' + key);
        }
      } else {
        curPropertyOrder = Object.keys(jsonSchema.properties);
      }
      // 报表配置组直接修改父对象，面板只声明部分属性时也要保留宿主原有数据。
      if (
        isObject(curValue) &&
        curPropertyOrder.some((key: string) =>
          editsParentStyle(jsonSchema.properties[key]),
        )
      ) {
        curJsonData = objClone(curValue);
      }
      // 其他非固定格式的Object类型
      curPropertyOrder.map((jsonKey: string) => {
        const curJsonItem = jsonSchema.properties[jsonKey];
        // 虚拟配置组直接编辑刚复制的父对象。跳过面板自身的键，避免序列化出额外的嵌套层级。
        if (editsParentStyle(curJsonItem)) return;
        const curOldValue = jsonData && jsonData[jsonKey];
        switch (getExpectType(curJsonItem.type)) {
          case 'array':
            curJsonData[jsonKey] = arraySchema2JsonData(
              curJsonItem,
              curOldValue,
            );
            break;
          case 'object':
            // 普通对象类型
            curJsonData[jsonKey] = objectSchema2JsonData(
              curJsonItem,
              curOldValue,
            );
            break;
          default:
            // 其他基础类型
            curJsonData[jsonKey] = baseSchema2JsonData(
              curJsonItem,
              curOldValue,
            );
        }
      });
    }
  }
  return curJsonData;
}

/** 按 items 逐行合并已有数据或默认数组，保留显式空数组，未提供值时创建一个初始项。 */
function arraySchema2JsonData(jsonSchema: any, jsonData: any) {
  let curJsonData = [];
  // 判断是否是数组类型
  if (jsonSchema && getExpectType(jsonSchema.type) === 'array') {
    // Array数据对象类型
    let oldValue = jsonData;
    if (
      hasProperties(oldValue) &&
      ((hasProperties(jsonSchema.default) &&
        typeof oldValue !== typeof jsonSchema.default) ||
        !isArray(oldValue))
    ) {
      // 表示当前数据类型发生变化，则丢弃旧版数据
      oldValue = undefined;
    }
    /** 旧版原有数值优先使用，其次在使用schema中定义的默认值 */
    const curValue = hasProperties(oldValue) ? oldValue : jsonSchema.default;

    if (getExpectType(jsonSchema.type) === 'array') {
      if (isArray(curValue)) {
        curValue.map((arrItem: any) => {
          curJsonData.push(
            schema2json(jsonSchema.items || { type: 'object' }, arrItem),
          );
        });
      } else if (curValue) {
        curJsonData = objClone(curValue);
      } else {
        const childItems = schema2json(
          jsonSchema.items || { type: 'object' },
          curValue,
        );
        // 没有可用的默认项时保持空数组，避免保存嵌套列表时把 undefined 序列化成 null。
        if (childItems !== undefined) curJsonData.push(childItems);
      }
    } else {
      // 考虑select类型（多选的数值也是以array对象记录）
      curJsonData = hasProperties(curValue) ? curValue : [];
    }
  }
  return curJsonData;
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
                : S extends { default: infer Default }
                  ? Default
                  : unknown;

export function schema2json<S extends { type: string }>(
  jsonSchema: S,
  jsonData?: unknown,
): SchemaValue<S>;
export function schema2json(jsonSchema: any, jsonData?: any): unknown {
  let curJsonData = {};
  if (getExpectType(jsonSchema.type) === 'object') {
    curJsonData = objectSchema2JsonData(jsonSchema, jsonData);
  } else if (getExpectType(jsonSchema.type) === 'array') {
    curJsonData = arraySchema2JsonData(jsonSchema, jsonData);
  } else {
    curJsonData = baseSchema2JsonData(jsonSchema, jsonData);
  }
  return curJsonData;
}
