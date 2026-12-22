/**
 * indexRoute2keyRoute：根据index索引路径获取对应的key值路径
 * 对象优先使用 propertyOrder 定位字段，索引 0 还可表示 items 或 options。
 * 【方法参数说明】
 * indexRoute: index索引路径
 * targetJsonSchemaObj: schema数据对象
 * */
export declare function indexRoute2keyRoute(
  indexRoute: string | number,
  targetJsonSchemaObj: any,
): string;
