/*
 * 汇集根数据合并、样式属性转换、对象比较、字段布局判断等通用工具。
 * 提供地址参数读取。
 */

import { isObject, isBorderType } from '@wibetter/json-utils';
import camelCase from 'lodash/camelCase';
import { needsStyleSheet } from './fieldStyles';

/** 仅对象根节点需要合并宿主附加字段。公式等标量根节点必须保留原值，否则字符串会变成字符索引对象。 */
export function mergeRootValue(
  incoming: any,
  generated: any,
  schemaType?: string,
) {
  // 这些字段已生成完整值，合并原对象会重新引入旧选项或无效的样式键。
  return schemaType !== 'input-table' &&
    schemaType !== 'event-action' &&
    schemaType !== 'css-code' &&
    !isBorderType(schemaType) &&
    isObject(generated)
    ? Object.assign({}, incoming, generated)
    : generated;
}

/** 嵌套规则和普通声明共用样式表，避免行内优先级盖住悬停、媒体查询等规则。数值交给 React 补单位。 */
export function buildStyle(
  style: Record<string, any> | undefined,
): Record<string, any> {
  const curStyle: Record<string, any> = {};
  if (style) {
    const scoped = needsStyleSheet(style);
    Object.keys(style).forEach((styleKey: string) => {
      const value = style[styleKey];
      if (
        styleKey.startsWith('$$') ||
        (typeof value !== 'number' && (scoped || typeof value !== 'string'))
      )
        return;
      // 将属性短横线命名转换为驼峰命名，如 background-color => backgroundColor
      if (styleKey.indexOf('-') > 0) {
        curStyle[camelCase(styleKey)] = value;
      } else {
        curStyle[styleKey] = value;
      }
    });
  }
  return curStyle;
}

export { isEqual } from '@wibetter/json-utils';

/*
 * 判断当前属性是否存在
 * 备注：要识别boolean类型的数值
 */
export function hasProperties(targetPropertie: any): boolean {
  let hasProperties = false;
  if (targetPropertie !== undefined && targetPropertie !== null) {
    // targetPropertie 等于""、0、false时均认为是存在的属性
    hasProperties = true;
  }
  return hasProperties;
}

/** 是否需要设置成两栏布局
 * 比较适合固定宽度的元素，
 * 比如：boolean、date、date-time、time、number、color、quantity
 * 呈现：element-title 和 content-item 在同一行展示
 * */
export function isNeedTwoColWarpStyle(format: string): boolean {
  let isNeedTwoColWarp = false;
  if (
    format === 'boolean' ||
    format === 'date' ||
    format === 'date-time' ||
    format === 'time' ||
    format === 'number' ||
    format === 'color' ||
    format === 'quantity' ||
    format === 'select'
  ) {
    isNeedTwoColWarp = true;
  }
  return isNeedTwoColWarp;
}

/** 根据className判断是否是基本类型元素
 *  基本类型元素：input、boolean、 date、date-time、 time、 url、
 *  textarea、number、 radio、 select、color、quantity
 * */
export function isBaseSchemaElem(elemClassName: string): boolean {
  let isBaseSchema = false;
  if (
    elemClassName.indexOf('input-schema') >= 0 ||
    elemClassName.indexOf('boolean-schema') >= 0 ||
    elemClassName.indexOf('date-schema') >= 0 ||
    elemClassName.indexOf('date-range-schema') >= 0 ||
    elemClassName.indexOf('date-time-schema') >= 0 ||
    elemClassName.indexOf('time-schema') >= 0 ||
    elemClassName.indexOf('url-schema') >= 0 ||
    elemClassName.indexOf('textarea-schema') >= 0 ||
    elemClassName.indexOf('number-schema') >= 0 ||
    elemClassName.indexOf('slider-schema') >= 0 ||
    elemClassName.indexOf('radio-schema') >= 0 ||
    elemClassName.indexOf('select-schema') >= 0 ||
    elemClassName.indexOf('color-schema') >= 0 ||
    elemClassName.indexOf('quantity-schema') >= 0
  ) {
    isBaseSchema = true;
  }
  return isBaseSchema;
}

/** 根据className判断是否是容器类型元素
 *  容器类型元素：func、style、data、object
 *  主要用于判断当前元素点击新增时是添加子元素还是添加兄弟节点，容器类型点击新增时则添加子节点。
 *  备注：array类型字段只有固定的一个items属性，不能新增其他子元素。
 * */
export function isBoxSchemaElem(elemClassName: string): boolean {
  let isBoxSchema = false;
  if (
    elemClassName.indexOf('func-schema') >= 0 ||
    elemClassName.indexOf('style-schema') >= 0 ||
    elemClassName.indexOf('data-schema') >= 0 ||
    elemClassName.indexOf('object-schema') >= 0
  ) {
    isBoxSchema = true;
  }
  return isBoxSchema;
}

/** 根据className判断是否是一级固定类型元素
 *  容器类型元素：func、style、data
 * */
export function isFirstSchemaElem(elemClassName: string): boolean {
  let isFirstSchema = false;
  if (
    elemClassName.indexOf('func-schema') >= 0 ||
    elemClassName.indexOf('style-schema') >= 0 ||
    elemClassName.indexOf('data-schema') >= 0
  ) {
    isFirstSchema = true;
  }
  return isFirstSchema;
}
/**
 * 获取当前url中的所有参数
 */
export function getParams(): Record<string, string> {
  let params = window.location.search;
  if (!params) {
    const currentHref = window.location.href;
    const startIndex = currentHref.lastIndexOf('?');
    params = currentHref.substring(startIndex);
  }
  const paramsObj: Record<string, string> = {};
  if (params) {
    const arr = params.substr(1).split('&');
    for (let i = 0, size = arr.length; i < size; i++) {
      const data = arr[i].split('=');
      if (data[0] && data[1]) {
        paramsObj[data[0]] = data[1];
      }
    }
  }
  return paramsObj;
}
/**
 * 获取当前url中的指定参数
 */
export function getURLParam(key: string): string {
  const params = window.location.search;
  if (params) {
    const arr = params.substr(1).split('&');
    for (let i = 0, size = arr.length; i < size; i++) {
      const data = arr[i].split('=');
      if (data[0] === key) {
        return data[1];
      }
    }
  }
  return '';
}
