/*
 * 集中导出设计器的类型注册接口、描述类型和高级配置表单构建工具。
 */

export { schemaRegistry, registerSchema } from './registry';
export { default as SchemaRegistry } from './registry';
export type { SchemaDescriptor, PropsSchema } from './types';
export { buildPropsSchema } from './schema';
