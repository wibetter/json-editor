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
export declare const defaultReportTextFields: string[];
export declare function editsParentStyle(schema: {
  type: string;
  bindToParent?: boolean;
  styleMode?: string;
  borderMode?: string;
}): boolean;
