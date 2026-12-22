/*
 * 按缓存类别管理编辑器的会话数据，首次访问时从 sessionStorage 读取到内存。
 * 合并短时间内的多次修改，在定时器到期、页面隐藏或编辑器请求刷新时写入存储。
 */

type Bucket = Record<string, any>;
const buckets = new Map<string, Bucket>();
const dirty = new Set<string>();
const form = 'json-editor-formData';
const ui = 'json-editor-cache';
const limits: Record<string, number> = { [form]: 100, [ui]: 64 };
const sessions = new Map<string, Map<string, Set<string>>>();

function track(mark: string, data: Bucket, key: string) {
  if (mark !== form && mark !== ui) return;
  let docs = sessions.get(mark);
  if (!docs) sessions.set(mark, (docs = new Map()));
  const id = key.split('|')[0];
  const fields = docs.get(id) ?? new Set<string>();
  fields.delete(key);
  fields.add(key);
  docs.delete(id);
  docs.set(id, fields);
  // 表单草稿独立于折叠状态，优先淘汰最早写入的文档。
  if (docs.size > limits[mark]) {
    const oldest = docs.keys().next().value!;
    for (const field of docs.get(oldest)!) delete data[field];
    docs.delete(oldest);
  }
}

export function cachePrefix(key: string, version?: number) {
  return encodeURIComponent('json-editor-' + key) + ':' + (version ?? '') + '|';
}

/** 清除指定文档各版本的字段草稿与 UI 状态。 */
export function clearEditorCache(key: string) {
  if (typeof window === 'undefined') return;
  const prefix = encodeURIComponent('json-editor-' + key) + ':';
  for (const mark of [form, ui]) {
    const data = bucket(mark);
    for (const name of Object.keys(data))
      if (name.startsWith(prefix)) deleteJSONEditorCache(name, mark);
  }
}
let timer: ReturnType<typeof setTimeout> | undefined;

/**
 * 按缓存标记取得内存中的键值表。第一次访问时从 sessionStorage 读取，无法读取或反序列化时从空表开始。
 */
function bucket(mark: string): Bucket {
  let data = buckets.get(mark);
  if (!data) {
    data = Object.create(null) as Bucket;
    try {
      const stored = window.sessionStorage.getItem(mark);
      if (stored) Object.assign(data, JSON.parse(stored));
    } catch {
      /* Storage may be disabled or contain an invalid entry. */
    }
    for (const key of Object.keys(data)) track(mark, data, key);
    buckets.set(mark, data);
  }
  return data;
}

/**
 * 取消待执行的计时器，为每个有修改的缓存表各执行一次持久化写入。
 * 页面离开或编辑器卸载时可立即调用。浏览器存储失败后，当前内存数据仍可读取。
 */
export function flushJSONEditorCache() {
  clearTimeout(timer);
  timer = undefined;
  if (typeof window === 'undefined') return;
  window.removeEventListener?.('pagehide', flushJSONEditorCache);
  for (const mark of dirty) {
    try {
      window.sessionStorage.setItem(mark, JSON.stringify(bucket(mark)));
    } catch {
      /* The in-memory value remains available when storage is full. */
    }
  }
  dirty.clear();
}

/**
 * 把指定缓存表标记为待写入。首次变更后开启 150 毫秒的批量写入窗口，期间后续写入共用同一计时器。
 */
function schedule(mark: string) {
  dirty.add(mark);
  if (timer !== undefined) return;
  window.addEventListener?.('pagehide', flushJSONEditorCache);
  timer = setTimeout(flushJSONEditorCache, 150);
}

/**
 * 按缓存标记和键名更新内存中的值，并安排持久化。
 * Object.is 判断相同的值会跳过写入，空键名和服务端调用会被忽略。
 */
export function saveJSONEditorCache(
  key: string,
  value: any,
  mark = 'json-editor-cache',
) {
  if (!key || typeof window === 'undefined') return;
  const data = bucket(mark);
  if (Object.is(data[key], value)) return;
  data[key] = value;
  track(mark, data, key);
  schedule(mark);
}

/**
 * 从对应缓存表读取指定键。空键名、键缺失或没有浏览器环境时返回 undefined。
 */
export function getJSONEditorCache(key: string, mark = 'json-editor-cache') {
  if (key && typeof window !== 'undefined') return bucket(mark)[key];
}

/**
 * 从对应缓存表删除指定键，且仅在该键确实存在时安排持久化。
 */
export function deleteJSONEditorCache(key: string, mark = 'json-editor-cache') {
  if (!key || typeof window === 'undefined') return;
  const data = bucket(mark);
  if (Object.prototype.hasOwnProperty.call(data, key)) {
    delete data[key];
    const docs = sessions.get(mark);
    const id = key.split('|')[0];
    const keys = docs?.get(id);
    keys?.delete(key);
    if (!keys?.size) docs?.delete(id);
    schedule(mark);
  }
}

// 行号不具备跨重载的身份。结构变动后不能再用旧下标恢复字段。
export function invalidateArrayCache(
  editor: string,
  route: string,
  from: number,
) {
  if (typeof window === 'undefined') return;
  const mark = 'json-editor-formData';
  const prefix = editor + '-' + (route ? route + '-' : '');
  for (const key of Object.keys(bucket(mark))) {
    if (!key.startsWith(prefix)) continue;
    const index = key.slice(prefix.length).split('-')[0];
    if (/^\d+$/.test(index) && Number(index) >= from)
      deleteJSONEditorCache(key, mark);
  }
}
