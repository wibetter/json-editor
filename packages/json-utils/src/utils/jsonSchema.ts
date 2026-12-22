/*
 * 判断 Schema 的结构和容器类型，计算节点的父级、相邻索引与相对位置，并提取默认选项值。
 */

import { getExpectType } from '$function/getExpectType';

/** 判断是否为空的Schema
 * 包括 通用schema和组件配置专用的schema
 * */
export function isEmptySchema(targetJsonSchema: any) {
  let isEmpty = true;
  if (!targetJsonSchema) {
    return isEmpty;
  }
  const curType = targetJsonSchema.type;
  if (
    curType === 'object' &&
    targetJsonSchema.properties &&
    targetJsonSchema.propertyOrder &&
    targetJsonSchema.propertyOrder.length > 0
  ) {
    // Object对象类型
    isEmpty = false;
  } else if (
    curType === 'array' &&
    targetJsonSchema.items &&
    targetJsonSchema.items.properties &&
    targetJsonSchema.items.propertyOrder &&
    targetJsonSchema.items.propertyOrder.length > 0
  ) {
    // Array数组类型
    isEmpty = false;
  } else if (
    (targetJsonSchema.type &&
      targetJsonSchema.type !== 'array' &&
      targetJsonSchema.type !== 'object') ||
    targetJsonSchema.type
  ) {
    // 其他基本类型
    isEmpty = false;
  }
  return isEmpty;
}

/** 判断是否是容器类型元素
 *  容器类型字段：object数值类型
 *  主要用于判断当前元素点击新增时是添加子元素还是添加兄弟节点，容器类型点击新增时则添加子节点。
 *  备注：array类型字段只有固定的一个items属性，不能新增其他子元素。
 * */
export function isContainerSchema(curSchema: any) {
  // 即使手写 Schema 省略 isContainer，事件名也不能被当作子字段编辑。
  if (curSchema.type === 'event-action') return false;
  let isContainerElem = false;
  const valueType = getExpectType(curSchema.type);
  const isContainer =
    curSchema.isContainer !== undefined ? curSchema.isContainer : true; // 默认 isContainer 为 true
  if (valueType === 'object' && isContainer) {
    isContainerElem = true;
  }
  return isContainerElem;
}

/** 判断是否是结构化的schema数据，
 *  根节点须为对象，根节点和排序表中的每个直接子项都须提供 properties 与 propertyOrder。
 * */
export function isStructuredSchema(jsonSchema: any) {
  let isStructured = true;
  const currentType = jsonSchema.type;
  if (
    currentType !== 'object' ||
    !jsonSchema.propertyOrder ||
    !jsonSchema.properties
  ) {
    isStructured = false;
  } else {
    jsonSchema.propertyOrder.map((key: string) => {
      /** 1. 获取当前schema对象 */
      const curSchemaData = jsonSchema.properties[key];
      /** 2. 判断是否是容器类型元素，如果是则禁止选中 */
      const curType = curSchemaData?.type;
      if (
        curType !== 'object' ||
        !key.trim() ||
        !curSchemaData?.propertyOrder ||
        !curSchemaData.properties
      ) {
        isStructured = false;
      }
    });
  }
  return isStructured;
}

/**
 * 判断是否是同一个父元素
 * 备注：用于判断两个元素是否在同一个父级容器中
 */
export function isSameParent(curIndex: string, targetIndex: string) {
  const curIndexArr = curIndex.split('-');
  const targetIndexArr = targetIndex.split('-');
  curIndexArr.pop();
  targetIndexArr.pop();
  if (curIndexArr.join('-') === targetIndexArr.join('-')) {
    return true;
  }
  return false;
}

/**
 * 判断当前元素在目标元素的位置 前 or 后（根据当前元素的位置和目标元素的位置）
 */
export function getCurPosition(curIndex: string, targetIndex: string) {
  const curIndexArr = curIndex.split('-');
  const targetIndexArr = targetIndex.split('-');
  for (
    let i = 0;
    i < Math.min(curIndexArr.length, targetIndexArr.length);
    i++
  ) {
    const diff = Number(curIndexArr[i]) - Number(targetIndexArr[i]);
    if (diff !== 0) return diff > 0 ? 'after' : 'before';
  }
  return curIndexArr.length > targetIndexArr.length ? 'after' : 'before';
}

/**
 * 获取父元素的路径值
 */
export function getParentIndexRoute(curIndexRoute: string | number) {
  const curIndexArr =
    typeof curIndexRoute === 'string'
      ? curIndexRoute.split('-')
      : [curIndexRoute.toString()];
  curIndexArr.pop();
  return curIndexArr.join('-');
}

/**
 * 获取下一个兄弟元素的路径值
 */
export function getNextIndexRoute(curIndexRoute: string | number) {
  const curIndexArr =
    typeof curIndexRoute === 'string'
      ? curIndexRoute.split('-')
      : [curIndexRoute.toString()];
  const lastIndex = curIndexArr.pop();
  const endIndex = Number(lastIndex) + 1;
  curIndexArr.push(`${endIndex}`);
  return curIndexArr.join('-');
}

/**
 * 获取父元素的路径值和当前index
 */
export function getParentIndexRoute_CurIndex(curIndexRoute: string | number) {
  const curIndexArr =
    typeof curIndexRoute === 'string'
      ? curIndexRoute.split('-')
      : [curIndexRoute.toString()];
  const curIndex: string = curIndexArr.pop() || '';
  return [curIndexArr.join('-'), curIndex];
}

/**
 * 将当前路径值向前移动一位
 */
export function moveForward(curIndexRoute: string | number) {
  const curIndexArr: any =
    typeof curIndexRoute === 'string'
      ? curIndexRoute.split('-')
      : [curIndexRoute.toString()];
  const curIndex: any = curIndexArr.pop();
  curIndexArr.push(Number(curIndex) - 1);
  return curIndexArr.join('-');
}

/**
 * 将当前路径值向后移动一位
 */
export function moveBackward(curIndexRoute: string | number) {
  const curIndexArr: any =
    typeof curIndexRoute === 'string'
      ? curIndexRoute.split('-')
      : [curIndexRoute.toString()];
  const curIndex = curIndexArr.pop();
  curIndexArr.push(Number(curIndex) + 1);
  return curIndexArr.join('-');
}

/**
 * 开启默认选中首项时读取第一个选项值，多选时将结果包装为数组。
 */
export function getDefaultOptionVal(jsonSchema: any, multiple?: boolean) {
  let defaultVal: any = '';
  let hasOptions = false;
  if (
    jsonSchema.defaultActiveFirstOption === false ||
    !jsonSchema.defaultActiveFirstOption
  ) {
    // 当默认不选择第一个数据项时，则不自动生成数值
    return undefined;
  }
  if (jsonSchema.options && jsonSchema.options[0]) {
    defaultVal = jsonSchema.options[0].value;
    hasOptions = true;
  }
  if (multiple || jsonSchema.multiple) {
    defaultVal = hasOptions ? [defaultVal] : [];
  }
  return defaultVal;
}

// 只补缺失的顺序，显式定义的顺序交给调用方维护。避免改写传入模板。
/** 只识别旧内置三分组模板，保留插件注册的同名 data 字段。 */
export function migrateTemplate(schema: any) {
  const fields = schema?.properties;
  const data = fields?.data;
  if (
    schema?.title !== 'jsonSchemaObject' ||
    fields?.func?.type !== 'object' ||
    fields?.style?.type !== 'object' ||
    data?.type !== 'data' ||
    data.title !== '数据设置' ||
    !data.properties?.c
  )
    return schema;
  return {
    ...schema,
    properties: { ...fields, data: { ...data, type: 'object' } },
  };
}

export function normalizeSchema(schema: any): any {
  schema = migrateTemplate(schema);
  if (schema?.type === 'array' && schema.items)
    return { ...schema, items: normalizeSchema(schema.items) };
  if (schema?.type !== 'object' || !schema.properties) return schema;
  const properties = Object.fromEntries(
    Object.keys(schema.properties).map((key) => [
      key,
      normalizeSchema(schema.properties[key]),
    ]),
  );
  return {
    ...schema,
    properties,
    propertyOrder: schema.propertyOrder ?? Object.keys(properties),
  };
}

/** 诊断首个无效节点。未提供顺序时由 normalizeSchema 补齐。 */
export function schemaError(
  node: any,
  path = '$',
  registered?: (type: string) => boolean,
): string | undefined {
  if (!node || typeof node.type !== 'string' || !node.type.trim())
    return path + '.type 缺失';
  if (registered && !registered(node.type))
    return path + '.type 未注册 ' + node.type;
  if (node.type === 'array')
    return schemaError(node.items, path + '.items', registered);
  if (node.type !== 'object') return;
  const fields = node.properties;
  if (!fields || typeof fields !== 'object' || Array.isArray(fields))
    return path + '.properties 应为对象';
  const order =
    node.propertyOrder === undefined ? Object.keys(fields) : node.propertyOrder;
  if (!Array.isArray(order)) return path + '.propertyOrder 应为数组';
  const seen = new Set<string>();
  for (const [index, key] of order.entries()) {
    const location = path + '.propertyOrder[' + index + ']';
    if (typeof key !== 'string' || !key.trim())
      return location + ' 字段名不能为空';
    if (seen.has(key)) return location + ' 重复字段 ' + key;
    if (!Object.prototype.hasOwnProperty.call(fields, key))
      return location + ' 未找到字段 ' + key;
    seen.add(key);
    const error = schemaError(
      fields[key],
      path + '.properties.' + key,
      registered,
    );
    if (error) return error;
  }
  for (const key of Object.keys(fields))
    if (!seen.has(key)) return path + '.propertyOrder 遗漏字段 ' + key;
  return undefined;
}
