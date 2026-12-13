export type RgbColor = {
  r: number;
  g: number;
  b: number;
};
export type RgbaColor = RgbColor & {
  alpha: number;
};
/**
 * 将三位或六位 Hex 拆成 0 到 255 的 RGB 分量，格式无效时返回 null。
 * 单独调用时允许省略 #，例如 abc 和 #abc 都会得到 170、187、204。
 */
export declare function hexToRgb(hex: string): RgbColor | null;
/**
 * 解析 #RGB、#RRGGBB 及逗号分隔的 rgb()、rgba()，非法格式或分量越界时返回 null。
 * 返回的 alpha 在未指定时为 1。六位 Hex、亮度、对比度和色板计算均忽略该透明度。
 */
export declare function parseColor(value: unknown): RgbaColor | null;
