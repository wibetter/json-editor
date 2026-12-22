/*
 * 从当前节点所在层级生成显隐公式的变量列表，包含当前字段标记和注册表中的类型名称。
 */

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
    /** 采用设计器中显示的类型名称，便于在变量列表中识别扩展字段。 */
    getTypeLabel: (type) => schemaRegistry.get(type)?.label,
  });
}
