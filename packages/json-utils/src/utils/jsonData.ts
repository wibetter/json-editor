/*
 * 拆分以连字符连接的 JSON 键路径，用于定位父对象和当前字段。
 */

/**
 * 获取父元素的key路径值
 */
export function getParentKeyRoute(curKeyRoute: string) {
  const curKeyArr = curKeyRoute.split('-');
  curKeyArr.pop();
  return curKeyArr.join('-');
}

/**
 * 获取父元素的key路径值和当前key
 */
export function getParentKeyRoute_CurKey(
  curKeyRoute: string,
): [string, string] {
  const curKeyArr: string[] = curKeyRoute.split('-');
  const curKey: string = curKeyArr.pop() || '';
  return [curKeyArr.join('-'), curKey];
}

/** 内部路径用 ~1 表示键名中的连字符，~0 表示波浪号。 */
export function fieldSegment(key: string) {
  return key.replace(/~/g, '~0').replace(/-/g, '~1');
}

/** 将从根对象开始的点分路径编码为内部 keyRoute。空值或无效路径沿用原字段路径。 */
export function nameToKeyRoute(name?: string) {
  if (typeof name !== 'string' || !name.trim() || name.includes('-')) return '';
  const keys = name.trim().split('.');
  if (keys.some((key) => !key.trim() || key === '__proto__')) return '';
  return keys.map(fieldSegment).join('-');
}

/** 路径的含义只由编码决定，避免同一路径随数据中其他字段的增删而改变。 */
export function fieldPath(route: string): string[] {
  if (!route) return [];
  return route
    .split('-')
    .map((key) => key.replace(/~1/g, '-').replace(/~0/g, '~'));
}
