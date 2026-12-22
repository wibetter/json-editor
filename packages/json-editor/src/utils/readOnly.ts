/** 含受保护字段的整块源码只允许查看。表单仍可独立修改可写兄弟字段。 */
export function protectedTree(schema: any): boolean {
  if (schema?.readOnly) return true;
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
    if (node?.readOnly) return true;
    node = node?.type === 'array' ? node.items : node?.properties?.[key];
  }
  return structural ? !!node?.readOnly : protectedTree(node);
}
