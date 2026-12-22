/*
 * 将嵌套 JSON 转为 TreeSelect 节点，并将节点的连字符路径还原为属性和数组下标表达式。
 */

import { isObject, isArray } from '$utils/typeof';

/**
 * 以指定根路径或 data 为起点，数字段转为数组下标，其余段转为点号属性。
 * */
export function dataRoute2dataPath(dataRoute: string, baseDataPath: string) {
  let dataPath = baseDataPath || 'data'; // 默认数据根路径值为data
  const dataRouteArr = dataRoute.split('-');
  dataRouteArr.map((path) => {
    if (/^\d+$/.test(path)) {
      dataPath = `${dataPath}[${path}]`;
    } else {
      dataPath = `${dataPath}.${path}`;
    }
  });
  return dataPath;
}

/**
 * 递归遍历对象属性和数组下标，以完整路径作为 TreeSelect 节点的 key 和 value。
 * 例如 users 数组首项的 name 属性生成 { title: 'name', key: 'users-0-name', value: 'users-0-name' }。
 * */
export function json2treeData(mockData: any, parentDataRoute: string) {
  let treeData: any[] = [];
  if (isObject(mockData)) {
    const mockDataProps = Object.keys(mockData);
    mockDataProps.map((propKey) => {
      const mockDataItem = mockData[propKey];
      const curDataRoute = parentDataRoute
        ? `${parentDataRoute}-${propKey}`
        : propKey;
      if (isObject(mockDataItem) || isArray(mockDataItem)) {
        treeData.push({
          title: propKey,
          value: curDataRoute,
          key: curDataRoute,
          children: json2treeData(mockDataItem, curDataRoute),
        });
      } else {
        treeData.push({
          title: propKey,
          value: curDataRoute,
          key: curDataRoute,
        });
      }
    });
  } else if (isArray(mockData)) {
    mockData.map((mockDataItem: any, index: number) => {
      const indexStr = index.toString();
      const curDataRoute = parentDataRoute
        ? `${parentDataRoute}-${index}`
        : indexStr;
      if (isObject(mockDataItem) || isArray(mockDataItem)) {
        treeData.push({
          title: indexStr,
          value: curDataRoute,
          key: curDataRoute,
          children: json2treeData(mockDataItem, curDataRoute),
        });
      } else {
        treeData.push({
          title: indexStr,
          value: curDataRoute,
          key: curDataRoute,
        });
      }
    });
  }
  return treeData;
}
