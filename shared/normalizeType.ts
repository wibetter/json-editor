/** 注册表共用的查找键。保留调用方的 Schema 和类型原文。 */
export function normalizeType(type: unknown): string {
  return typeof type === 'string' ? type.trim().toLowerCase() : '';
}
