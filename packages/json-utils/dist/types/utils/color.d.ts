/** 红、绿、蓝三个通道均为 0 到 255 的整数。 */
export type RgbColor = {
    r: number;
    g: number;
    b: number;
};
/** alpha 使用 0 到 1 的小数，0 表示完全透明，1 表示完全不透明。 */
export type RgbaColor = RgbColor & {
    alpha: number;
};
/**
 * 将十六进制颜色拆成独立的红、绿、蓝通道。
 * 三位简写会逐位展开，例如 `#aBc` 和 `aabbcc` 都得到 { r: 170, g: 187, b: 204 }。
 *
 * @param hex 三位或六位十六进制字符串，允许首尾空白、大小写混用及省略前缀 #。
 * @returns 每个通道的十进制整数。位数不符、带透明度或含非十六进制字符时返回 null。
 */
export declare function hexToRgb(hex: string): RgbColor | null;
/**
 * 将配置中的颜色字面量解析为 RGBA，供颜色校验、转换和样式回显共用。
 * Hex 在此入口必须带 #。rgb() 和 rgba() 使用逗号分隔的整数通道，
 * 超出范围的值直接判为无效，便于调用方保留原配置或使用默认值。
 *
 * @param value 待解析的配置值，支持 #RGB、#RRGGBB、rgb() 和 rgba()。
 * @returns 包含 alpha 的新对象，未指定透明度时 alpha 为 1。
 * 非字符串、非法颜色、未解析的 CSS 变量和颜色关键字均返回 null。
 */
export declare function parseColor(value: unknown): RgbaColor | null;
