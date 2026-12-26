/**
 * 获取父元素的key路径值
 */
export declare function getParentKeyRoute(curKeyRoute: string): string;
/**
 * 获取父元素的key路径值和当前key
 */
export declare function getParentKeyRoute_CurKey(curKeyRoute: string): [string, string];
/** 内部路径用 ~1 表示键名中的连字符，~0 表示波浪号。 */
export declare function fieldSegment(key: string): string;
/** 将从根对象开始的点分路径编码为内部 keyRoute。空值或无效路径沿用原字段路径。 */
export declare function nameToKeyRoute(name?: string): string;
/** 路径的含义只由编码决定，避免同一路径随数据中其他字段的增删而改变。 */
export declare function fieldPath(route: string): string[];
