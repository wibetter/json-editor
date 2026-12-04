/**
 * 将早期 Schema 根节点的标题、类型和特殊控件结构迁移为新版。
 * 子节点采用新版迁移规则。返回迁移后的独立数据。
 */
export declare function oldSchemaToNewSchemaV1(oldSchema: any): any;
/**
 * 复制传入的旧 Schema，并返回转换后的数据。原有属性顺序会被保留，缺失顺序时从 properties 补齐。
 */
export declare function oldSchemaToNewSchema(oldSchema: any): any;
