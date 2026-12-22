/*
 * 按展示顺序逐层定位 Schema 节点，兼容数组元素和选择项使用的特殊索引。
 */

import { objClone } from '$utils/index';
/**
 * getSchemaByIndexRoute: 根据index索引路径获取对应的schema数据
 * 【方法参数说明】
 * indexRoute: index索引路径
 * targetJsonSchemaObj: schema数据对象
 * useObjClone: 是否进行深拷贝，避免影响原有数据。（默认不进行深拷贝）
 */
export function getSchemaByIndexRoute(
  indexRoute: string | number,
  targetJsonSchemaObj: any,
  useObjClone?: boolean,
) {
  let node = targetJsonSchemaObj;
  if (indexRoute === '') return useObjClone ? objClone(node) : node;
  for (const part of String(indexRoute).split('-')) {
    if (!node || !/^(0|[1-9]\d*)$/.test(part)) return undefined;
    if (node.type === 'array' && part === '0') node = node.items;
    else if (node.options && part === '0') node = node.options;
    else {
      const key = (node.propertyOrder ?? Object.keys(node.properties ?? {}))[
        Number(part)
      ];
      if (
        key === undefined ||
        !Object.prototype.hasOwnProperty.call(node.properties ?? {}, key)
      )
        return undefined;
      node = node.properties[key];
    }
  }
  return useObjClone ? objClone(node) : node;
}
