export type InputTableKey = string | number | boolean;
export type InputTableOption = Record<string, any>;
/** 保留标识的原始类型，使 0、"0" 和 false 可以分别选中。 */
export declare function getInputTableKey(
  option: InputTableOption,
): InputTableKey | undefined;
/** 单选和多选共用同一套还原规则。复制整行，避免修改表单时改到候选项或默认值。 */
export declare function inputTableValue(schema: any, data: any): any;
