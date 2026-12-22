/**
 * 以指定根路径或 data 为起点，数字段转为数组下标，其余段转为点号属性。
 * */
export declare function dataRoute2dataPath(
  dataRoute: string,
  baseDataPath: string,
): string;
/**
 * 递归遍历对象属性和数组下标，以完整路径作为 TreeSelect 节点的 key 和 value。
 * 例如 users 数组首项的 name 属性生成 { title: 'name', key: 'users-0-name', value: 'users-0-name' }。
 * */
export declare function json2treeData(
  mockData: any,
  parentDataRoute: string,
): any[];
