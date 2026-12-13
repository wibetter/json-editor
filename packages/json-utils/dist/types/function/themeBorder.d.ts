declare const sides: readonly ['top', 'right', 'bottom', 'left'];
declare const attributes: readonly ['width', 'style', 'color'];
type Side = (typeof sides)[number] | 'all';
type Attribute = (typeof attributes)[number];
type Border = Partial<Record<Attribute, string>>;
type Styles = Record<string, any>;
/** “全部”模式按属性回显四边的共同值。 */
export declare function readThemeBorder(value: Styles, side: Side): Border;
/** 从最新值修改指定边。四边相同只写一个 border，清空后不保留空声明。 */
export declare function themeBorderValue(
  value: Styles,
  edit?: {
    side: Side;
    key: Attribute;
    value?: string | number;
  },
): Styles;
export {};
