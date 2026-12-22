import { normalizeType } from '../../../../shared/normalizeType';

/** 事件配置已移除字段级 readOnly 选项。上级容器的只读限制仍由路径检查执行。 */
function fieldLocked(schema: any): boolean {
  return !!schema?.readOnly && normalizeType(schema.type) !== 'event-action';
}

/** 含受保护字段的整块源码只允许查看。表单仍可独立修改可写兄弟字段。 */
export function protectedTree(schema: any): boolean {
  if (fieldLocked(schema)) return true;
  if (schema?.type === 'array') return protectedTree(schema.items);
  return (
    schema?.type === 'object' &&
    Object.values(schema.properties ?? {}).some(protectedTree)
  );
}

export function lockedPath(
  schema: any,
  keys: string[],
  structural = false,
): boolean {
  let node = schema;
  for (const key of keys) {
    if (fieldLocked(node)) return true;
    node = node?.type === 'array' ? node.items : node?.properties?.[key];
  }
  return structural ? fieldLocked(node) : protectedTree(node);
}
