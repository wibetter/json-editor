/*
 * 沿 properties 逐层查询键路径对应的字段定义，支持在 Schema 副本上查找。
 */

import { fieldPath } from '../utils/jsonData';
import { objClone } from '$utils/index';
/**
 * getSchemaByKeyRoute: 根据key值路径获取对应的schema数据
 * 【方法参数说明】
 * keyRoute: key值路径
 * targetJsonSchemaObj: schema数据对象
 * useObjClone: 是否进行深拷贝，避免影响原有数据。（默认不进行深拷贝）
 */
export function getSchemaByKeyRoute(
  keyRoute: string,
  targetJsonSchemaObj: any,
  useObjClone?: boolean,
) {
  let node = useObjClone ? objClone(targetJsonSchemaObj) : targetJsonSchemaObj;
  for (const key of fieldPath(keyRoute, node, true)) {
    if (!node || !key) return undefined;
    if (
      node.type === 'array' &&
      (key === 'items' || /^(0|[1-9]\d*)$/.test(key))
    )
      node = node.items;
    else if (Object.prototype.hasOwnProperty.call(node.properties ?? {}, key))
      node = node.properties[key];
    else return undefined;
  }
  return node;
}
