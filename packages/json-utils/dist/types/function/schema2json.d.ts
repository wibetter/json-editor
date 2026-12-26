/**
 * 按实际数据路径组织字段定义，供初始值、只读检查、缓存类型和数组模板共用。
 * 只复制路径有变化的分支，原 Schema 继续负责展示顺序和节点定位。
 */
export declare function buildDataSchema(schema: any): any;
/** 声明值保留 CSS 单位，选择器和带块的 @ 规则可以继续嵌套。 */
export interface CssObject {
    [key: string]: string | number | CssObject;
}
/** 根据字段期望的值类型分派转换逻辑，将传入的数据与 Schema 合并。 */
export type SchemaValue<S> = S extends {
    type: 'object';
    properties: infer Props;
} ? {
    [K in keyof Props]: SchemaValue<Props[K]>;
} : S extends {
    type: 'array';
    items: infer Item;
} ? SchemaValue<Item>[] : S extends {
    type: 'boolean';
} ? boolean : S extends {
    type: 'number' | 'slider';
} ? number | undefined : S extends {
    type: 'input' | 'textarea' | 'url' | 'color' | 'date' | 'date-time' | 'time';
} ? string | undefined : S extends {
    type: 'json';
    jsonKind: 'array';
} ? import('./json2schema').JSONValue[] : S extends {
    type: 'json';
} ? import('./json2schema').JSONValue : S extends {
    type: 'select';
    multiple: true;
} ? unknown[] | undefined : S extends {
    type: 'css-code';
} ? CssObject : S extends {
    default: infer Default;
} ? Default : unknown;
export declare function schema2json<S extends {
    type: string;
}>(jsonSchema: S, jsonData?: unknown): SchemaValue<S>;
