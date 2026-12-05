export interface ReportStyleField {
  key: string;
  label: string;
  kind: 'text' | 'length' | 'number' | 'color' | 'select';
  options?: {
    label: string;
    value: string | number;
  }[];
  min?: number;
  placeholder?: string;
}
export declare const reportTextFields: ReportStyleField[];
/** 通用文本面板初始显示这四项；面板配置可按需选入字体族、行高，或只展示其中一部分。 */
export declare const defaultReportTextFields: string[];
/**
 * 表单编辑和 Schema 转 JSON 共用的同层写入规则。显式开启 bindToParent 的日期范围、
 * 报表描边和图表阴影可以直接维护同层字段，转换时跳过这些面板项自身的键。
 * 主题边框、容器背景及自定义 CSS 有独立的对象结构，始终绑定自身。
 */
export declare function editsParentStyle(schema: {
  type: string;
  bindToParent?: boolean;
  styleMode?: string;
  borderMode?: string;
}): boolean;
