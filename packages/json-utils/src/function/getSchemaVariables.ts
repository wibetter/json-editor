/*
 * 为公式编辑器收集当前字段所在对象的变量，按展示顺序去重并补齐未列入排序表的属性。
 */

import { getParentIndexRoute_CurIndex } from '../utils/jsonSchema';
import { getSchemaByIndexRoute } from './getSchemaByIndexRoute';

/** 公式引用直接父对象的字段。数组行使用 items 的 Schema 路径，不带数据行号。 */
export function getSchemaVariables(
  rootSchema: any,
  indexRoute: string | number = '',
  options: {
    includeSelf?: boolean;
    /** 将字段类型名转换为变量标签，缺少映射时使用原始类型名。 */
    getTypeLabel?: (type: string) => string | undefined;
  } = {},
): { label: string; value: string; tag: string }[] {
  if (!rootSchema || indexRoute === '') return [];
  const [route, index] = getParentIndexRoute_CurIndex(indexRoute);
  const parent = getSchemaByIndexRoute(route, rootSchema);
  const properties = parent?.properties;
  if (!properties || parent.type === 'array') return [];

  // 按原始索引定位当前字段，再去重、过滤失效键并补齐排序表中遗漏的字段。
  const order: string[] = Array.isArray(parent.propertyOrder)
    ? parent.propertyOrder
    : Object.keys(properties);
  const currentKey = order[Number(index)];
  const keys = Array.from(new Set([...order, ...Object.keys(properties)]));
  return keys
    .filter(
      (key) =>
        (options.includeSelf || key !== currentKey) &&
        Object.prototype.hasOwnProperty.call(properties, key) &&
        properties[key],
    )
    .map((key) => {
      const field = properties[key];
      return {
        label: field.title || key,
        value: key,
        tag:
          key === currentKey
            ? 'self'
            : options.getTypeLabel?.(field.type) || field.type,
      };
    });
}
