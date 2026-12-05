import {
  getParentIndexRoute,
  getSchemaByIndexRoute,
} from '@wibetter/json-utils';
import type { FormulaVariable } from '@wibetter/json-editor';
import { schemaRegistry } from '$core/registry';

/**
 * 根据正在配置的节点位置，生成 onShow 公式可选的同层变量。
 *
 * indexRoute 是 Schema 树的索引路径，例如「1-0-2」可能指向数组 items 中的第三个字段。
 * 先沿路径找到直接父节点，再读取它的 properties，不能用根 properties 或高级配置表单的
 * description/default 等元数据代替。变量 value 使用同层实际 key，和 JSONEditor 运行时
 * 「直接父级数据优先」的表达式作用域一致，因此数组内的字段也无需写固定的行下标。
 *
 * 当前字段也保留在目录中，仅以 tag: 'self' 标记，不创建名为 self 的别名。
 * 返回值只供高级配置面板渲染，不写入用户 Schema，也不修改共享的类型描述文件。
 */
export function getVisibilityVariables(
  rootSchema: any,
  indexRoute: string = '',
): FormulaVariable[] {
  // 根字段没有父节点；items 自身是数组元素模板，没有可确定的同层字段 key。
  // 这两种情况不伪造变量。items 内部的对象字段仍通过其父级 properties 正常生成目录。
  if (!rootSchema || !indexRoute) return [];
  const parent = getSchemaByIndexRoute(
    getParentIndexRoute(indexRoute),
    rootSchema,
  );
  const properties = parent?.properties;
  if (!properties || parent.type === 'array') return [];

  // 节点位置按原 propertyOrder 定位；展示时过滤过期 key，并补齐未列入排序表的字段，
  // 避免导入的 Schema 未维护完整 propertyOrder 时遗漏可用变量或重复展示同一节点。
  const order: string[] = Array.isArray(parent.propertyOrder)
    ? parent.propertyOrder
    : Object.keys(properties);
  const currentKey = order[Number(indexRoute.split('-').pop())];
  const keys = Array.from(new Set([...order, ...Object.keys(properties)]));
  return keys
    .filter(
      (key) =>
        Object.prototype.hasOwnProperty.call(properties, key) &&
        properties[key],
    )
    .map((key) => {
      const field = properties[key];
      return {
        label: field.title || key,
        value: key,
        tag:
          key === currentKey
            ? 'self'
            : schemaRegistry.get(field.type)?.label || field.type,
      };
    });
}
