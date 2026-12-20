/**
 * schema2Json：根据schema数据内容生成一份对应的json数据
 * 当前包含三个转换方法：baseSchema2JsonData、objectSchema2JsonData、arraySchema2JsonData
 * 【方法参数说明】
 * jsonSchema: schema数据对象，主要根据此对象生成对应的json数据
 * jsonData: json数据对象，会优先使用此jsonData对应的数值
 * */
import { inputTableValue } from './inputTable';
import { themeBorderValue } from './themeBorder';
import { hasProperties, objClone } from '$utils/index';
// import { toJS } from 'mobx';
import { isArray, isObject, isFunction } from '$utils/typeof';
import { initFlexStyleData } from '$data/index';
import { TypeDataList } from '$data/TypeDataList';
import { getDefaultOptionVal } from '$utils/jsonSchema';
import { editsParentStyle, isBorderType } from '$data/reportStyle';
import { getExpectType } from '$function/getExpectType';

// 用于区分 对象 和 数组 类型
function isEqualByType(value1: any, value2: any) {
  return (
    `${isObject(value1)}-${isArray(value1)}` ===
    `${isObject(value2)}-${isArray(value2)}`
  );
}

/**
 * 基础类型的schema转jsonData
 * 根据jsonSchema和旧版的jsonData生成一份对应的jsonData
 * 备注：使用旧版数据，以便进行新旧数据融合
 * */
function baseSchema2JsonData(jsonSchema: any, jsonData: any) {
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
    case 'json':
      /* 转成json类型进行特殊处理，需要保证json类型的数值是json对象 */
      let curJsonItemData: any = ''; // 字符串类型的json数据
      // 判断当前jsonData是否是对象类型
      if (isObject(curValue) || isArray(curValue)) {
        curJsonItemData = curValue;
      } else if (isFunction(curValue) || curValue === '') {
        // 函数类型自动替换成默认的json数据"{}"
        curJsonItemData = {};
      } else {
        /** 当前的curJsonData是一个字符串，需要判断是否可以系列化成一个json对象
         * 如果不能系列化一个json对象，则自动转换成一个默认的json数据"{}"
         */
        try {
          // 进行格式化（检查是否是合格的json数据）
          curJsonItemData = JSON.parse(curValue);
        } catch (err) {
          // 不合格的json数据自动转换成一个默认的json数据"{}"
          curJsonItemData = {};
        }
      }
      curJsonData = curJsonItemData;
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
  return curJsonData;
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

/**
 * Object类型的schema转jsonData
 * 根据jsonSchema和旧版的jsonData生成一份对应的jsonData
 * 备注：使用旧版数据，以便进行新旧数据融合
 * */
function objectSchema2JsonData(jsonSchema: any, jsonData: any) {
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
      curJsonData = Object.assign(curJsonData, curValue);
    } else if (
      oldValue === undefined &&
      jsonItem.default &&
      isObject(jsonItem.default)
    ) {
      curJsonData = jsonItem.default;
    } else if (jsonSchema.properties) {
      let curPropertyOrder = [];
      if (jsonSchema.propertyOrder) {
        curPropertyOrder = jsonSchema.propertyOrder;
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

/**
 * Array类型的schema转jsonData
 * 根据jsonSchema和旧版的jsonData生成一份对应的jsonData
 * 备注：使用旧版数据，以便进行新旧数据融合
 * */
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
        curJsonData = curValue;
      } else {
        const childItems = schema2json(
          jsonSchema.items || { type: 'object' },
          curValue,
        );
        curJsonData.push(childItems);
      }
    } else {
      // 考虑select类型（多选的数值也是以array对象记录）
      curJsonData = hasProperties(curValue) ? curValue : [];
    }
  }
  return curJsonData;
}

/**
 * 根据jsonSchema和旧版的jsonData生成一份对应的jsonData
 * 备注：使用旧版数据，以便进行新旧数据融合
 * */
export function schema2json(jsonSchema: any, jsonData: any) {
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
