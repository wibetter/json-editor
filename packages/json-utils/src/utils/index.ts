/*
 * 提供查询参数解析与序列化、深拷贝、对象比较、属性存在性判断和字符串截断工具。
 */

import {
  cloneDeep,
  isEqual as _isEqual,
  truncate as truncateStr,
} from 'lodash';
import qs from 'qs';
import { isObject } from '$utils/typeof';

/**
 * 获取 URL 上的所有参数
 * 例如，页面地址含 ?a1=123 时返回 { a1: '123' }。
 */
export function urlParse() {
  let urlParams = {};
  if (location.search) {
    urlParams = qs.parse(location.search.substring(1));
  }
  return urlParams;
}

/**
 * 转换成 URL 上的参数字符串
 * @param {*} urlParams
 * 例如：{a1: 123} => a1=123
 */
export function urlStringify(urlParams: any) {
  let urlStr = '';
  if (urlParams) {
    urlStr = qs.stringify(urlParams);
  }
  return urlStr;
}

/** js对象数据深拷贝，避免数据联动 */
export function objClone(targetObj: any) {
  // const newObj = JSON.stringify(targetObj);
  // return JSON.parse(newObj);
  return cloneDeep(targetObj);
}

/** 深度比较完整内容，id 和 lastUpdateTime 与其他字段一样参与比较。 */
export function isEqual(targetObj: any, nextTargetObj: any) {
  return _isEqual(targetObj, nextTargetObj);
}

/**
 * 仅适用于调用方保证内容变化时 id 或 lastUpdateTime 也会变化的对象。
 * 两个字段都匹配且至少一个有值时跳过内容比较，均无值时回退到深度比较。
 */
export function isEqualByIdT(targetObj: any, nextTargetObj: any) {
  if (
    hasProperties(targetObj) !== hasProperties(nextTargetObj) ||
    typeof targetObj !== typeof nextTargetObj
  ) {
    return false;
  }
  if (isObject(targetObj)) {
    const { id, lastUpdateTime } = targetObj;
    if (
      id !== nextTargetObj.id ||
      lastUpdateTime !== nextTargetObj.lastUpdateTime
    ) {
      return false;
    }
    if (hasProperties(id) || hasProperties(lastUpdateTime)) return true;
  }
  return isEqual(targetObj, nextTargetObj);
}

/** 判断当前属性是否存在
 * 备注：要识别boolean类型的数值 */
export function hasProperties(targetProperties: any) {
  let hasProperties = false;
  if (targetProperties !== undefined && targetProperties !== null) {
    // targetProperties 等于""、0、false时均认为是存在的属性
    hasProperties = true;
  }
  return hasProperties;
}

// 截断字符串，避免撑开元素
// https://www.lodashjs.com/docs/lodash.truncate
export function truncate(str: string, paramConfig: any) {
  if (str) {
    return truncateStr(str, paramConfig);
  }
  return truncateStr(str, paramConfig);
}
