/*
 * 提供基本值、对象、数组和函数的类型判断，以及网址和日期时间的格式检测。
 * 识别字符串选项数组、旧版枚举中的计量单位与颜色值，供字段处理逻辑按数据类型分支。
 */

import { TypeDataList } from '@wibetter/json-utils';

/** 识别以 http:// 或 https:// 开头的字符串，供判断链接内容使用。 */
export function isURL(s: string): boolean {
  return /^http[s]?:\/\/.*/.test(s);
}

/** 通过对象类型标签识别字符串原始值和包装对象。 */
export function isString(o: any): boolean {
  return Object.prototype.toString.call(o).slice(8, -1) === 'String';
}

/** 同时接受数字原始值和 Number 包装对象，不转换数字字符串。 */
export function isNumber(value: any): boolean {
  return (
    typeof value === 'number' ||
    Object.prototype.toString.call(value) === '[object Number]'
  );
}

/** 通过对象类型标签识别布尔原始值和包装对象。 */
export function isBoolean(o: any): boolean {
  return Object.prototype.toString.call(o).slice(8, -1) === 'Boolean';
}

/** 匹配 YYYY-MM-DD 形式的日期文本，仅检查格式。 */
export function isDateStr(dateStr: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(dateStr);
}

/** 匹配日期和时间以空白分隔的文本，允许时间部分包含秒数。 */
export function isDateTimeStr(dateStr: string): boolean {
  return (
    /^\d{4}-\d{2}-\d{2}\s\d{2}:\d{2}$/.test(dateStr) ||
    /^\d{4}-\d{2}-\d{2}\s\d{2}:\d{2}:\d{2}$/.test(dateStr)
  );
}

/** 识别 HH:mm 和 HH:mm:ss 两种时间格式。 */
export function isTimeStr(dateStr: string): boolean {
  return /^\d{2}:\d{2}:\d{2}$/.test(dateStr) || /^\d{2}:\d{2}$/.test(dateStr);
}

/**
 *  判断是否是数组类型
 * */
export function isArray(curObj: any): boolean {
  let isArray = false;
  if (Object.prototype.toString.call(curObj).slice(8, -1) === 'Array') {
    isArray = true;
  }
  return isArray;
}

/**
 * 判断数组元素是否全部为字符串，空数组也满足此条件。
 */
export function isSelect(curObj: any): boolean {
  if (!isArray(curObj)) {
    return false;
  }
  for (let ind = 0, size = curObj.length; ind < size; ind++) {
    const arrItem = curObj[ind];
    if (!isString(arrItem)) {
      // 只要有一个不是string类型就认为不是select
      return false;
    }
  }
  return true;
}

/**
 *  判断是否是对象类型
 * */
export function isObject(curObj: any): boolean {
  let isObject = false;
  if (Object.prototype.toString.call(curObj).slice(8, -1) === 'Object') {
    isObject = true;
  }
  return isObject;
}

/**
 * 检查传入值是否出现在计量模板的旧版 enum 单位清单中。
 * */
export function isQuantity(val: any): boolean {
  let isObject = false;
  // 获取当前计量单位元素可选的单位类型
  const quantityList = TypeDataList.quantity.properties.quantity.enum;
  if (quantityList.indexOf(val) >= 0) {
    isObject = true;
  }
  return isObject;
}

/**
 *  判断是否是颜色值
 * */
export { isColor } from '@wibetter/json-utils';

/**
 *  判断是否是函数类型
 * */
export function isFunction(curObj: any): boolean {
  let isFunction = false;
  if (Object.prototype.toString.call(curObj).slice(8, -1) === 'Function') {
    isFunction = true;
  }
  return isFunction;
}
