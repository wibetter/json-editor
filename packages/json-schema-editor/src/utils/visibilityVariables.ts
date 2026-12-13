import { getSchemaVariables } from '@wibetter/json-utils';
import type { FormulaVariable } from '@wibetter/json-editor';
import { schemaRegistry } from '$core/registry';

/** 显隐表达式也可引用当前字段。self 只是标记，插入公式的仍是字段本身的 key。 */
export function getVisibilityVariables(
  rootSchema: any,
  indexRoute: string | number = '',
): FormulaVariable[] {
  return getSchemaVariables(rootSchema, indexRoute, {
    includeSelf: true,
    getTypeLabel: (type) => schemaRegistry.get(type)?.label,
  });
}
