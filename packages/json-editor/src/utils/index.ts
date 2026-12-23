/*
 * 汇集根数据合并、样式属性转换、对象比较、字段布局判断等通用工具。
 * 提供地址参数读取、表达式属性求值。
 */

import { evalExpression } from './expression';
import { isObject, isBorderType } from '@wibetter/json-utils';
import camelCase from 'lodash/camelCase';

/** 仅对象根节点需要合并宿主附加字段。公式等标量根节点必须保留原值，否则字符串会变成字符索引对象。 */
export function mergeRootValue(
  incoming: any,
  generated: any,
  schemaType?: string,
) {
  // 表格选项和边框已生成完整值，合并原对象会重新引入旧选项或转换前的边框键。
  return schemaType !== 'input-table' &&
    schemaType !== 'event-action' &&
    !isBorderType(schemaType) &&
    isObject(generated)
    ? Object.assign({}, incoming, generated)
    : generated;
}

/** 将短横线样式键转换为 React 使用的驼峰形式，保留以短横线开头的 CSS 变量名。 */
export function buildStyle(
  style: Record<string, any> | undefined,
): Record<string, any> {
  const curStyle: Record<string, any> = {};
  if (style) {
    Object.keys(style).forEach((styleKey: string) => {
      // 将属性短横线命名转换为驼峰命名，如 background-color => backgroundColor
      if (styleKey.indexOf('-') > 0) {
        curStyle[camelCase(styleKey)] = (style as any)[styleKey];
      } else {
        curStyle[styleKey] = (style as any)[styleKey];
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

/**
 * 处理 Props 数据，所有以 On 或者 Expr 结尾的 prop 都进行一次计算
 *
 * xxxOn
 * xxxExpr
 */
export function getExprProperties(
  schema: any,
  data: any,
  ignoreList: string[] = ['name'],
): any {
  Object.getOwnPropertyNames(schema).forEach((key: string) => {
    if (ignoreList && ~ignoreList.indexOf(key)) {
      return;
    }

    let parts = /^(.*)(On|Expr)$/.exec(key) || [];
    const type = parts[2];
    let value = schema[key];

    if (
      value &&
      typeof value === 'string' &&
      parts[1] &&
      (type === 'On' || type === 'Expr')
    ) {
      key = parts[1];
      schema[key] = evalExpression(value, data || {});
    }
  });

  return schema;
}
