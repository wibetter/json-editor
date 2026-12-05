// 由表单控件和 Schema 设计器共用，保证可选子项与实际写入键一致。
export interface StyleField {
  key: string;
  label: string;
  kind: 'text' | 'length' | 'number' | 'color' | 'select';
  options?: { label: string; value: string | number }[];
  min?: number;
  placeholder?: string;
}

export const textFields: StyleField[] = [
  {key: 'fontSize', label: '字号', kind: 'length', placeholder: '例如 14 或 14px'},
  {key: 'fontWeight', label: '字重', kind: 'select', options: [
    { label: '常规', value: 'normal' }, { label: '粗体', value: 'bold' },
    ...[100,200,300,400,500,600,700,800,900].map(value => ({label: String(value), value})),
  ]},
  {key: 'color', label: '文字颜色', kind: 'color'},
  {key: 'textAlign', label: '对齐', kind: 'select', options: [
    {label: '左对齐', value: 'left'}, {label: '居中', value: 'center'}, {label: '右对齐', value: 'right'},
  ]},
  {key: 'fontFamily', label: '字体族', kind: 'text'},
  {key: 'lineHeight', label: '行高', kind: 'length'},
];
export const defaultTextFields = ['fontSize', 'fontWeight', 'color', 'textAlign'];
