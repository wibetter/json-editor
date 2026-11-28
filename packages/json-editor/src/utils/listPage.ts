export const pageSize = 100;
export function listPage(length: number, requested: number) {
  const page = Math.max(1, Math.min(requested, Math.ceil(length / pageSize)));
  const start = (page - 1) * pageSize;
  return { page, start, end: start + pageSize };
}

// Keep identity separate from the editable data, including duplicate primitive rows.
const identities = new WeakMap<any[], number[]>();
let nextId = 1;
export function rowIds(rows: any[]) {
  let ids = identities.get(rows);
  if (!ids) {
    ids = [];
    identities.set(rows, ids);
  }
  while (ids.length < rows.length) ids.push(nextId++);
  return ids;
}
export function insertRowId(rows: any[], index: number) {
  rowIds(rows).splice(index, 0, nextId++);
}
