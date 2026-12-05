// 由表单控件和 Schema 设计器共用，保证可选子项与实际写入键一致。
export interface ReportStyleField {
  key: string;
  label: string;
  kind: 'text' | 'length' | 'number' | 'color' | 'select';
  options?: { label: string; value: string | number }[];
  min?: number;
  placeholder?: string;
}

export const reportTextFields: ReportStyleField[] = [
  {
    key: 'fontSize',
    label: '字号',
    kind: 'length',
    placeholder: '例如 14 或 14px',
  },
  {
    key: 'fontWeight',
    label: '字重',
    kind: 'select',
    options: [
      { label: '常规', value: 'normal' },
      { label: '粗体', value: 'bold' },
      ...[100, 200, 300, 400, 500, 600, 700, 800, 900].map((value) => ({
        label: String(value),
        value,
      })),
    ],
  },
  { key: 'color', label: '文字颜色', kind: 'color' },
  {
    key: 'textAlign',
    label: '对齐',
    kind: 'select',
    options: [
      { label: '左对齐', value: 'left' },
      { label: '居中', value: 'center' },
      { label: '右对齐', value: 'right' },
    ],
  },
  { key: 'fontFamily', label: '字体族', kind: 'text' },
  { key: 'lineHeight', label: '行高', kind: 'length' },
];
export const defaultReportTextFields = [
  'fontSize',
  'fontWeight',
  'color',
  'textAlign',
];

// 对象的虚拟配置项可直接维护同层的报表属性，不在 JSON 中生成额外嵌套。
export function editsParentStyle(schema: {
  type: string;
  bindToParent?: boolean;
  styleMode?: string;
  borderMode?: string;
}) {
  return (
    schema.bindToParent === true &&
    (schema.type === 'date-range' ||
      (schema.type === 'border' && schema.borderMode !== 'theme') ||
      (schema.type === 'background-shadow' && schema.styleMode === 'chart'))
  );
}
