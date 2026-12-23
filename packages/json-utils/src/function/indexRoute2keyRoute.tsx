/*
 * 将设计器的节点索引路径转换为字段键路径，识别数组元素和选项列表的路径段。
 */

import { fieldSegment } from '../utils/jsonData';

/**
 * indexRoute2keyRoute：根据index索引路径获取对应的key值路径
 * 对象优先使用 propertyOrder 定位字段，索引 0 还可表示 items 或 options。
 * 【方法参数说明】
 * indexRoute: index索引路径
 * targetJsonSchemaObj: schema数据对象
 * */
export function indexRoute2keyRoute(
  indexRoute: string | number,
  targetJsonSchemaObj: any,
) {
  let curJsonSchemaObj = targetJsonSchemaObj;
  let curKeyRoute = '';
  const indexRouteArr =
    typeof indexRoute === 'string'
      ? indexRoute.split('-')
      : [indexRoute.toString()];
  for (let index = 0, size = indexRouteArr.length; index < size; index++) {
    // 获取指定路径的json数据对象，需要按以下步骤（备注：确保是符合规则的json格式数据）
    const curIndex = indexRouteArr[index];
    if (curIndex === '0' && curJsonSchemaObj.items) {
      // 从items中获取数据
      curJsonSchemaObj = curJsonSchemaObj.items; // 对象类型数据引用
      curKeyRoute = curKeyRoute ? `${curKeyRoute}-items` : 'items';
    } else if (curIndex === '0' && curJsonSchemaObj.options) {
      // 从options中获取数据
      curJsonSchemaObj = curJsonSchemaObj.options;
      curKeyRoute = curKeyRoute ? `${curKeyRoute}-options` : 'options';
    } else if (curIndex) {
      // 1、先根据路径值获取key值
      let curKey = '0';
      // 1、先根据路径值获取key值
      if (curJsonSchemaObj.propertyOrder) {
        curKey = curJsonSchemaObj.propertyOrder[curIndex];
      } else if (curJsonSchemaObj.properties) {
        const propertyOrder = Object.keys(curJsonSchemaObj.properties);
        curKey = propertyOrder[Number(curIndex)];
      }
      // 2、根据key值获取对应的json数据对象
      curJsonSchemaObj = curJsonSchemaObj.properties[curKey]; // 对象类型数据引用
      const segment = curKey && fieldSegment(curKey);
      curKeyRoute = curKeyRoute ? `${curKeyRoute}-${segment}` : segment;
    }
  }
  return curKeyRoute;
}
