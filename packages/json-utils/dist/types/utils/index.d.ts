/**
 * 获取 URL 上的所有参数
 * 例如：比如当前页面的地址为 xx?a1=123 则 urlParse() => {a1: 123}
 */
export declare function urlParse(): {};
/**
 * 转换成 URL 上的参数字符串
 * @param {*} urlParams
 * 例如：{a1: 123} => a1=123
 */
export declare function urlStringify(urlParams: any): string;
/** js对象数据深拷贝，避免数据联动 */
export declare function objClone(targetObj: any): any;
/** 深度比较完整内容，id 和 lastUpdateTime 与其他字段一样参与比较。 */
export declare function isEqual(targetObj: any, nextTargetObj: any): boolean;
/**
 * 仅适用于调用方保证内容变化时 id 或 lastUpdateTime 也会变化的对象。
 * 两个字段都匹配且至少一个有值时跳过内容比较，均无值时回退到深度比较。
 */
export declare function isEqualByIdT(
  targetObj: any,
  nextTargetObj: any,
): boolean;
/** 判断当前属性是否存在
 * 备注：要识别boolean类型的数值 */
export declare function hasProperties(targetProperties: any): boolean;
export declare function truncate(str: string, paramConfig: any): string;
