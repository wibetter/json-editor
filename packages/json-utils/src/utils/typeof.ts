/*
 * 检查基础值与容器类型，并通过日期、网址、颜色、计量单位和字符串数组等特征辅助推断字段类型。
 */

import { parseColor } from './color';
import { TypeDataList } from '$data/TypeDataList';

/** 识别以 http:// 或 https:// 开头的字符串，供推断网址输入框使用。 */
export function isURL(s: any) {
  return /^http[s]?:\/\/.*/.test(s);
}

/** 通过对象类型标签识别字符串原始值和包装对象。 */
export function isString(o: any) {
  return Object.prototype.toString.call(o).slice(8, -1) === 'String';
}

/** 同时接受数字原始值和 Number 包装对象，不转换数字字符串。 */
export function isNumber(value: any) {
  return (
    typeof value === 'number' ||
    Object.prototype.toString.call(value) === '[object Number]'
  );
}

/** 通过对象类型标签识别布尔原始值和包装对象。 */
export function isBoolean(o: any) {
  return Object.prototype.toString.call(o).slice(8, -1) === 'Boolean';
}

/** 检查年月日是否采用 YYYY-MM-DD 格式，不校验日历日期的有效性。 */
export function isDateStr(dateStr: string) {
  return /^\d{4}-\d{2}-\d{2}$/.test(dateStr);
}

/** 匹配日期与时间以空白分隔的文本，时间可精确到分或秒。 */
export function isDateTimeStr(dateStr: string) {
  return (
    /^\d{4}-\d{2}-\d{2}\s\d{2}:\d{2}$/.test(dateStr) ||
    /^\d{4}-\d{2}-\d{2}\s\d{2}:\d{2}:\d{2}$/.test(dateStr)
  );
}

/** 识别 HH:mm 和 HH:mm:ss 两种时间格式。 */
export function isTimeStr(dateStr: string) {
  return /^\d{2}:\d{2}:\d{2}$/.test(dateStr) || /^\d{2}:\d{2}$/.test(dateStr);
}

/**
 *  判断是否是数组类型
 * */
export function isArray(curObj: any) {
  let isArray = false;
  if (Object.prototype.toString.call(curObj).slice(8, -1) === 'Array') {
    isArray = true;
  }
  return isArray;
}

/**
 * 判断数组元素是否全部为字符串，空数组也满足此条件。
 */
export function isSelect(curObj: any) {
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
export function isObject(curObj: any) {
  let isObject = false;
  if (Object.prototype.toString.call(curObj).slice(8, -1) === 'Object') {
    isObject = true;
  }
  return isObject;
}

/**
 * 检查传入值是否出现在计量模板的旧版 enum 单位清单中。
 * */
export function isQuantity(val: string) {
  let isObject = false;
  // 获取当前计量单位元素可选的单位类型
  const quantityList = TypeDataList.quantity.properties.quantity?.enum || [];
  if (quantityList.indexOf(val) >= 0) {
    isObject = true;
  }
  return isObject;
}

/**
 * 识别颜色字面量、透明色及支持的主题变量，排除仅含 RGB 通道的变量。
 * */
export function isColor(colorVal: string) {
  if (typeof colorVal !== 'string') return false;
  const value = colorVal.trim();
  // 只识别颜色变量，避免把长度变量或 RGB 通道列表推断成颜色控件。
  return (
    parseColor(value) !== null ||
    /^#(?:[\da-f]{4}|[\da-f]{8})$/i.test(value) ||
    value === 'transparent' ||
    (/^var\(\s*--(?:brand-color|color-(?:bg|text|border|icon|button-primary))(?:-[a-z0-9]+)*\s*\)$/.test(
      value,
    ) &&
      !/-rgb\s*\)$/.test(value))
  );
}

/**
 *  判断是否是函数类型
 * */
export function isFunction(curObj: any) {
  let isFunction = false;
  if (Object.prototype.toString.call(curObj).slice(8, -1) === 'Function') {
    isFunction = true;
  }
  return isFunction;
}
