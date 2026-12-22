/** 识别以 http:// 或 https:// 开头的字符串，供推断网址输入框使用。 */
export declare function isURL(s: any): boolean;
/** 通过对象类型标签识别字符串原始值和包装对象。 */
export declare function isString(o: any): boolean;
/** 同时接受数字原始值和 Number 包装对象，不转换数字字符串。 */
export declare function isNumber(value: any): boolean;
/** 通过对象类型标签识别布尔原始值和包装对象。 */
export declare function isBoolean(o: any): boolean;
/** 检查年月日是否采用 YYYY-MM-DD 格式，不校验日历日期的有效性。 */
export declare function isDateStr(dateStr: string): boolean;
/** 匹配日期与时间以空白分隔的文本，时间可精确到分或秒。 */
export declare function isDateTimeStr(dateStr: string): boolean;
/** 识别 HH:mm 和 HH:mm:ss 两种时间格式。 */
export declare function isTimeStr(dateStr: string): boolean;
/**
 *  判断是否是数组类型
 * */
export declare function isArray(curObj: any): boolean;
/**
 * 判断数组元素是否全部为字符串，空数组也满足此条件。
 */
export declare function isSelect(curObj: any): boolean;
/**
 *  判断是否是对象类型
 * */
export declare function isObject(curObj: any): boolean;
/**
 * 检查传入值是否出现在计量模板的旧版 enum 单位清单中。
 * */
export declare function isQuantity(val: string): boolean;
/**
 * 识别颜色字面量、透明色及支持的主题变量，排除仅含 RGB 通道的变量。
 * */
export declare function isColor(colorVal: string): boolean;
/**
 *  判断是否是函数类型
 * */
export declare function isFunction(curObj: any): boolean;
