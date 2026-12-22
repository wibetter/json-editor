/**
 * keyRoute2indexRoute：根据key值路径获取对应的index索引路径
 * 有序属性按键名查找下标，数组元素和选项列表在路径中记为 0。
 * 【方法参数说明】
 * keyRoute: key值路径
 * targetJsonSchemaObj: schema数据对象
 * */
export declare function keyRoute2indexRoute(
  keyRoute: string,
  targetJsonSchemaObj: any,
): string;
