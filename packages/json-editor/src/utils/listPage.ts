/*
 * 按数据量和分页配置计算有效页码及列表切片范围。
 * 通过 WeakMap 为每个数组单独维护行标识，使重复值的行在增删或移动时仍可区分。
 */

export const pageSize = 5;
/**
 * 根据数据总数和请求页码返回有效页码及 slice 使用的起止下标。
 * 列表为空时页码为 1。删除末页数据后会将页码限制在剩余页范围内。
 */
export function listPage(
  length: number,
  requested: number,
  size = pageSize,
  enabled = true,
) {
  const limit = Number.isSafeInteger(size) && size > 0 ? size : pageSize;
  const pages = enabled ? Math.ceil(length / limit) : 1;
  const page = Math.max(1, Math.min(requested, pages));
  const start = (page - 1) * limit;
  return {
    page,
    start,
    end: enabled ? start + limit : length,
    pageSize: limit,
  };
}

// Keep identity separate from the editable data, including duplicate primitive rows.
const identities = new WeakMap<any[], number[]>();
let nextId = 1;
/**
 * 按数组实例查找行 ID，为新增位置分配新 ID。ID 与行值独立，因此重复的原始值也能拥有独立身份。
 * 增删排序时由 Store 同步维护返回的 ID 列表。
 */
export function rowIds(rows: any[]) {
  let ids = identities.get(rows);
  if (!ids) {
    ids = [];
    identities.set(rows, ids);
  }
  while (ids.length < rows.length) ids.push(nextId++);
  return ids;
}
/**
 * 在数据数组插入前，于同一位置插入新 ID。之后原有行的身份会随位置移动。
 */
export function insertRowId(rows: any[], index: number) {
  rowIds(rows).splice(index, 0, nextId++);
}
