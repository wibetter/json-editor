/** 公式引用直接父对象的字段。数组行使用 items 的 Schema 路径，不带数据行号。 */
export declare function getSchemaVariables(
  rootSchema: any,
  indexRoute?: string | number,
  options?: {
    includeSelf?: boolean;
    getTypeLabel?: (type: string) => string | undefined;
  },
): {
  label: string;
  value: string;
  tag: string;
}[];
