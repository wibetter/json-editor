/*
 * 每个 editorKey 对应一条 sessionStorage 记录。文档版本在记录内部隔离，
 * 各类缓存独立按最后写入顺序排列，短时间内的修改合并为一次写入。
 */

import type { JSONStore } from '$types/index';

type CacheOwner = Pick<JSONStore, 'editorKey' | 'options'>;
type Entries = Map<string, any>;
type Category = 'collapse' | 'formData' | 'recentColors';

const limit = 500;
const evictionSize = 200;
const editors = new Map<string, Record<Category, Entries>>();
const pending = new Map<string, Set<Category>>();
let timer: ReturnType<typeof setTimeout> | undefined;

function evictOldest(entries: Entries) {
  let count = 0;
  for (const key of entries.keys()) {
    entries.delete(key);
    if (++count === evictionSize) break;
  }
}

function readEntries(data: unknown): Entries {
  if (!data || typeof data !== 'object' || Array.isArray(data))
    return new Map();
  const entries = new Map(Object.entries(data));
  while (entries.size > limit) evictOldest(entries);
  return entries;
}

/** 只在当前编辑器首次访问时读取自己的记录。 */
function editorCache(key: string) {
  let cache = editors.get(key);
  if (!cache) {
    let stored;
    try {
      stored = JSON.parse(window.sessionStorage.getItem(key) || 'null');
    } catch {
      // 存储被禁用或记录损坏时仍可使用内存缓存。
    }
    cache = {
      collapse: readEntries(stored?.collapse),
      formData: readEntries(stored?.formData),
      recentColors: readEntries(stored?.recentColors),
    };
    editors.set(key, cache);
  }
  return cache;
}

function versionPrefix(store: CacheOwner) {
  return (store.options?.documentVersion ?? '1.0') + '|';
}

function storageKey(store: CacheOwner) {
  if (typeof window === 'undefined' || store?.options?.cache === false) return;
  return store?.editorKey;
}

function isQuotaError(error: unknown) {
  const cause = error as { name?: string; code?: number };
  return (
    cause?.name === 'QuotaExceededError' ||
    cause?.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
    cause?.code === 22 ||
    cause?.code === 1014
  );
}

/** 写入失败时只淘汰本次有修改的类别，最多重试一次。 */
function persist(key: string, changed: Set<Category>) {
  const cache = editors.get(key)!;
  function write() {
    window.sessionStorage.setItem(
      key,
      JSON.stringify({
        collapse: Object.fromEntries(cache.collapse),
        formData: Object.fromEntries(cache.formData),
        recentColors: Object.fromEntries(cache.recentColors),
      }),
    );
  }
  try {
    write();
  } catch (error) {
    if (!isQuotaError(error)) return;
    for (const category of changed) evictOldest(cache[category]);
    try {
      write();
    } catch {
      // 配额仍不足时保留剩余内存数据，不影响其他编辑器写入。
    }
  }
}

function cancelIfIdle() {
  if (pending.size || timer === undefined) return;
  clearTimeout(timer);
  timer = undefined;
  window.removeEventListener?.('pagehide', flushJSONEditorCache);
}

export function flushJSONEditorCache() {
  for (const [key, changed] of pending) persist(key, changed);
  pending.clear();
  cancelIfIdle();
}

function schedule(key: string, category: Category) {
  let changed = pending.get(key);
  if (!changed) pending.set(key, (changed = new Set()));
  changed.add(category);
  if (timer !== undefined) return;
  window.addEventListener?.('pagehide', flushJSONEditorCache);
  timer = setTimeout(flushJSONEditorCache, 150);
}

function forget(key: string) {
  pending.delete(key);
  editors.delete(key);
  cancelIfIdle();
}

/** 只同步当前实例。匿名实例的键无法复用，卸载时一并清理。 */
export function releaseEditorCache(key: string, anonymous = false) {
  if (!editors.has(key)) return;
  if (anonymous) return clearEditorCache(key);
  const changed = pending.get(key);
  if (changed) persist(key, changed);
  forget(key);
}

/** 清空指定 editorKey 下所有版本的缓存，同时取消该编辑器的延迟写入。 */
export function clearEditorCache(key: string) {
  if (!key || typeof window === 'undefined') return;
  forget(key);
  try {
    window.sessionStorage.removeItem(key);
  } catch {
    // 浏览器可能禁止访问 sessionStorage。
  }
}

export function getJSONEditorCache(
  store: CacheOwner,
  category: Category,
  field: string,
) {
  const editorKey = storageKey(store);
  if (!editorKey) return;
  return editorCache(editorKey)[category].get(versionPrefix(store) + field);
}

/** 更新已有字段时将其移至队尾。undefined 删除该字段，保留 false、0 和空字符串。 */
export function saveJSONEditorCache(
  store: CacheOwner,
  category: Category,
  field: string,
  value: any,
) {
  const editorKey = storageKey(store);
  if (!editorKey) return;
  const entries = editorCache(editorKey)[category];
  const key = versionPrefix(store) + field;
  if (Object.is(entries.get(key), value)) return;
  entries.delete(key);
  if (value !== undefined) entries.set(key, value);
  if (entries.size > limit) evictOldest(entries);
  schedule(editorKey, category);
}

/** 数组结构变动后，仅让当前版本内受下标变化影响的字段草稿失效。 */
export function invalidateArrayCache(
  store: CacheOwner,
  route: string,
  from: number,
) {
  const editorKey = storageKey(store);
  if (!editorKey) return;
  const entries = editorCache(editorKey).formData;
  const prefix = versionPrefix(store) + (route ? route + '-' : '');
  const size = entries.size;
  for (const key of entries.keys()) {
    if (!key.startsWith(prefix)) continue;
    const index = key.slice(prefix.length).split('-')[0];
    if (/^\d+$/.test(index) && Number(index) >= from) entries.delete(key);
  }
  if (size !== entries.size) schedule(editorKey, 'formData');
}

/**
 * 数组增删、移动时，同步调整当前版本下的展开下标及所有后代面板路径。
 * 表单草稿仍由 invalidateArrayCache 清理，折叠缓存不含业务数据，可以跟随原行。
 * 先收集再写回，避免交换两行时第一笔写入把第二行原有的折叠状态覆盖掉。
 */
export function remapArrayCollapse(
  store: CacheOwner,
  route: string,
  mapIndex: (index: number) => number | undefined,
) {
  const key = storageKey(store);
  if (!key) return;
  const active = 'active:' + route;
  const opened = getJSONEditorCache(store, 'collapse', active);
  if (Number.isInteger(opened) && opened >= 0) {
    saveJSONEditorCache(store, 'collapse', active, mapIndex(opened) ?? -1);
  }

  // 路径本身已编码。只替换数组路径之后的首个数字段，保留更深层的键、下标和类别。
  const entries = editorCache(key).collapse;
  const version = versionPrefix(store);
  const parent = route ? route + '-' : '';
  const prefixes = ['collapse:', 'active:'].map(
    (type) => version + type + parent,
  );
  const moved: Entries = new Map();
  for (const [field, value] of entries) {
    const prefix = prefixes.find((start) => field.startsWith(start));
    if (!prefix) continue;
    const match = /^(\d+)(-.*)?$/.exec(field.slice(prefix.length));
    if (!match) continue;
    const index = Number(match[1]);
    const target = mapIndex(index);
    if (target === index) continue;
    entries.delete(field);
    if (target !== undefined)
      moved.set(prefix + target + (match[2] || ''), value);
    schedule(key, 'collapse');
  }
  for (const [field, value] of moved) entries.set(field, value);
}
