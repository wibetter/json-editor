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
/** 新建字体面板包含全部排版工具。已配置 fields 的面板继续使用自己的子项清单。 */
export declare const defaultReportTextFields: string[];
/** border-style 与已有的 border 共用同一个配置和数据协议。 */
export declare function isBorderType(type?: string): type is "border" | "border-style";
/**
 * 表单编辑和 Schema 转 JSON 共用的同层写入规则。显式开启 bindToParent 的日期范围、
 * 报表描边和图表阴影可以直接维护同层字段，转换时跳过这些面板项自身的键。
 * 主题边框、容器背景及自定义 CSS 有独立的对象结构，始终绑定自身。
 */
export declare function editsParentStyle(schema: {
    type: string;
    name?: string;
    bindToParent?: boolean;
    styleMode?: string;
    borderMode?: string;
}): boolean;
