/** 请求预览和确认共用组装过程。仅转换被编辑过的分组，未改文本优先取回原来的值和类型。 */
export function assemble(initial: any, values: any, changed: Set<string>) {
  const result = { ...initial };
  for (const field of ['url', 'method', 'dataType']) {
    if (changed.has(field) || !initial.url) result[field] = values[field];
  }
  for (const field of ['headers', 'data']) {
    if (!changed.has(field)) continue;
    const entries = (values[field] ?? [])
      .filter((row: any) => row?.key)
      .map(({ key, value }: any) => {
        const old = initial[field]?.[key];
        if ((typeof old === 'string' ? old : JSON.stringify(old)) === value)
          return [key, old];
        if (field === 'data') {
          try {
            return [key, JSON.parse(value)];
          } catch {
            /* 文本参数 */
          }
        }
        return [key, value ?? ''];
      });
    if (entries.length) result[field] = Object.fromEntries(entries);
    else delete result[field];
  }
  if (changed.has('cache') || changed.has('cacheTime')) {
    if (values.cache) result.cache = values.cacheTime ?? 3000;
    else delete result.cache;
  }
  return result;
}

/** 规范化只用于分组比较。保留行号和原键名，三行以上重复时也标记第一行。 */
export function conflicts(rows: { key?: string }[] = [], header = false) {
  const first = new Map<string, number>();
  const errors = new Set<number>();
  rows.forEach((row, i) => {
    const text = row?.key?.trim();
    if (!text) return;
    const key = header ? text.toLowerCase() : text;
    if (first.has(key)) {
      errors.add(first.get(key)!);
      errors.add(i);
    } else first.set(key, i);
  });
  return errors;
}

/** 摘要和预览不展示查询、锚点或用户信息。凭据不完整时也避免原样回显。 */
export function safePath(url = '') {
  const path = url.split(/[?#]/, 1)[0].replace(/^(.*?\/\/)[^/]*@/, '$1');
  return path.includes('@') ? '地址已隐藏' : path;
}

/** 仅在副本上逐层保留键和类型，未知业务键下的令牌、数组项和字符串化 JSON 也不会泄漏。 */
function shape(value: any): unknown {
  if (value === null) return 'null';
  if (Array.isArray(value)) return value.map(shape);
  if (typeof value === 'object')
    return Object.fromEntries(
      Object.entries(value).map(([key, v]) => [key, shape(v)]),
    );
  return typeof value;
}

/** 白名单输出请求结构，避免把业务扩展中的凭据带入 DOM。 */
export function preview(request: any) {
  return JSON.stringify(
    {
      方法: request.method?.toUpperCase(),
      路径: safePath(request.url),
      格式: request.dataType,
      缓存毫秒: request.cache === true ? 3000 : (request.cache ?? '关闭'),
      请求头: shape(request.headers ?? {}),
      参数: shape(request.data ?? {}),
    },
    null,
    2,
  );
}
