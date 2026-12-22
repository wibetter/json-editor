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

/** 内部路径用 ~1 表示键名中的连字符，~0 表示波浪号。旧路径优先逐段匹配。 */
export function fieldSegment(key: string) {
  return key.replace(/~/g, '~0').replace(/-/g, '~1');
}

export function fieldPath(
  route: string,
  source: any,
  schema = false,
): string[] {
  if (!route) return [];
  const parts = route.split('-');
  const keys: string[] = [];
  let node = source;
  for (let i = 0; i < parts.length; i++) {
    const target = schema ? node?.properties : node;
    let key = parts[i].replace(/~1/g, '-').replace(/~0/g, '~');
    const own = (k: string) =>
      target != null && Object.prototype.hasOwnProperty.call(target, k);
    if (target && !own(key)) {
      // 兼容旧版直接传入的 minimum-child 等字面键。
      for (let j = i + 1; j < parts.length; j++) {
        const name = parts.slice(i, j + 1).join('-');
        if (own(name)) {
          key = name;
          i = j;
          break;
        }
      }
    }
    keys.push(key);
    node =
      schema && node?.items ? node.items : own(key) ? target[key] : undefined;
  }
  return keys;
}
