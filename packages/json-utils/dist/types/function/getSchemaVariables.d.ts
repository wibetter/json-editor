/** 公式引用直接父对象的字段。数组行使用 items 的 Schema 路径，不带数据行号。 */
export declare function getSchemaVariables(
  rootSchema: any,
  indexRoute?: string | number,
  options?: {
    includeSelf?: boolean;
    /** 将字段类型名转换为变量标签，缺少映射时使用原始类型名。 */
    getTypeLabel?: (type: string) => string | undefined;
  },
): {
  label: string;
  value: string;
  tag: string;
}[];
