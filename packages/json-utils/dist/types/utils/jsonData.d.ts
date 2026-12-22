/**
 * 获取父元素的key路径值
 */
export declare function getParentKeyRoute(curKeyRoute: string): string;
/**
 * 获取父元素的key路径值和当前key
 */
export declare function getParentKeyRoute_CurKey(
  curKeyRoute: string,
): [string, string];
/** 内部路径用 ~1 表示键名中的连字符，~0 表示波浪号。旧路径优先逐段匹配。 */
export declare function fieldSegment(key: string): string;
export declare function fieldPath(
  route: string,
  source: any,
  schema?: boolean,
): string[];
