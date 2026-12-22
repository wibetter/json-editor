/*
 * 按 Schema 中的属性顺序将字段键路径转换为树节点的索引路径，用于定位嵌套字段。
 */

/**
 * keyRoute2indexRoute：根据key值路径获取对应的index索引路径
 * 有序属性按键名查找下标，数组元素和选项列表在路径中记为 0。
 * 【方法参数说明】
 * keyRoute: key值路径
 * targetJsonSchemaObj: schema数据对象
 * */
import { fieldPath } from '../utils/jsonData';
export function keyRoute2indexRoute(
  keyRoute: string,
  targetJsonSchemaObj: any,
) {
  let curJsonSchemaObj = targetJsonSchemaObj;
  let curIndexRoute = '';
  const keyRouteArr = fieldPath(keyRoute, targetJsonSchemaObj, true);
  for (let index = 0, size = keyRouteArr.length; index < size; index++) {
    const curKey = keyRouteArr[index];
    if (!curJsonSchemaObj || !curKey) return '-1';
    if (curKey) {
      // 1、先根据路径值获取key值
      let curIndex = -1;
      // 1、先根据路径值获取key值
      if (curJsonSchemaObj.propertyOrder) {
        curIndex = curJsonSchemaObj.propertyOrder.indexOf(curKey);
        // 2、根据key值获取对应的json数据对象
        curJsonSchemaObj = curJsonSchemaObj.properties[curKey]; // 对象类型数据引用
      } else if (curJsonSchemaObj.properties) {
        const propertyOrder = Object.keys(curJsonSchemaObj.properties);
        curIndex = propertyOrder.indexOf(curKey);
        // 2、根据key值获取对应的json数据对象
        curJsonSchemaObj = curJsonSchemaObj.properties[curKey]; // 对象类型数据引用
      } else if (
        curJsonSchemaObj.items &&
        (curKey === 'items' || /^(0|[1-9]\d*)$/.test(curKey))
      ) {
        // 兼容数组类型
        curIndex = 0; // curKey;
        curJsonSchemaObj = curJsonSchemaObj.items; // 对象类型数据引用
      } else if (curJsonSchemaObj.options) {
        // 兼容数组类型
        curIndex = 0;
        curJsonSchemaObj = curJsonSchemaObj.options;
      }
      if (curIndex < 0) return '-1';
      curIndexRoute = curIndexRoute
        ? `${curIndexRoute}-${curIndex}`
        : curIndex.toString();
    }
  }
  return curIndexRoute;
}
