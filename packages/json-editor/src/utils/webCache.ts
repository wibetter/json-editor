type Bucket = Record<string, any>;
const buckets = new Map<string, Bucket>();
const dirty = new Set<string>();
let timer: ReturnType<typeof setTimeout> | undefined;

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
    buckets.set(mark, data);
  }
  return data;
}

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

function schedule(mark: string) {
  dirty.add(mark);
  if (timer !== undefined) return;
  window.addEventListener?.('pagehide', flushJSONEditorCache);
  timer = setTimeout(flushJSONEditorCache, 150);
}

export function saveJSONEditorCache(
  key: string,
  value: any,
  mark = 'json-editor-cache',
) {
  if (!key || typeof window === 'undefined') return;
  const data = bucket(mark);
  if (Object.is(data[key], value)) return;
  data[key] = value;
  schedule(mark);
}

export function getJSONEditorCache(key: string, mark = 'json-editor-cache') {
  if (key && typeof window !== 'undefined') return bucket(mark)[key];
}

export function deleteJSONEditorCache(key: string, mark = 'json-editor-cache') {
  if (!key || typeof window === 'undefined') return;
  const data = bucket(mark);
  if (Object.prototype.hasOwnProperty.call(data, key)) {
    delete data[key];
    schedule(mark);
  }
}
