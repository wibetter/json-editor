/*
 * 定义报表字体样式的可选子项和默认字段清单，并判断哪些控件直接读写父对象的属性。
 */

import { nameToKeyRoute } from '../utils/jsonData';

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
      { label: '两端对齐', value: 'justify' },
    ],
  },
  { key: 'fontFamily', label: '字体族', kind: 'text' },
  { key: 'lineHeight', label: '行高', kind: 'length' },
  { key: 'fontStyle', label: '斜体', kind: 'text' },
  { key: 'textDecoration', label: '文字装饰', kind: 'text' },
  { key: 'verticalAlign', label: '垂直对齐', kind: 'text' },
];
/** 新建字体面板包含全部排版工具。已配置 fields 的面板继续使用自己的子项清单。 */
export const defaultReportTextFields = reportTextFields.map(({ key }) => key);

/** border-style 与已有的 border 共用同一个配置和数据协议。 */
export function isBorderType(type?: string) {
  return type === 'border' || type === 'border-style';
}

/**
 * 表单编辑和 Schema 转 JSON 共用的同层写入规则。显式开启 bindToParent 的日期范围、
 * 报表描边和图表阴影可以直接维护同层字段，转换时跳过这些面板项自身的键。
 * 主题边框、容器背景及自定义 CSS 有独立的对象结构，始终绑定自身。
 */
export function editsParentStyle(schema: {
  type: string;
  name?: string;
  bindToParent?: boolean;
  styleMode?: string;
  borderMode?: string;
}) {
  return (
    schema.bindToParent === true &&
    !nameToKeyRoute(schema.name) &&
    (schema.type === 'date-range' ||
      (isBorderType(schema.type) && schema.borderMode !== 'theme') ||
      (schema.type === 'background-style' && schema.styleMode === 'chart'))
  );
}
