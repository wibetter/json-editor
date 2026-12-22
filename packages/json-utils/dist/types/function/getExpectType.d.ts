/** 查找字段对应的值类型，未登记时沿用传入的类型名。 */
export declare function getExpectType(type: string): string;
/** 为扩展字段登记值类型，遇到已有映射时保留原规则并提示调用方。 */
export declare function registerExpectType(type: string, valType: string): void;
