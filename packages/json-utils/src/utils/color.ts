/*
 * 将十六进制和 RGB、RGBA 颜色文本解析为数值通道，供颜色识别与样式转换共用。
 */

/** 红、绿、蓝三个通道均为 0 到 255 的整数。 */
export type RgbColor = { r: number; g: number; b: number };
/** alpha 使用 0 到 1 的小数，0 表示完全透明，1 表示完全不透明。 */
export type RgbaColor = RgbColor & { alpha: number };

// 颜色解析与转换

/**
 * 将十六进制颜色拆成独立的红、绿、蓝通道。
 * 三位简写会逐位展开，例如 `#aBc` 和 `aabbcc` 都得到 { r: 170, g: 187, b: 204 }。
 *
 * @param hex 三位或六位十六进制字符串，允许首尾空白、大小写混用及省略前缀 #。
 * @returns 每个通道的十进制整数。位数不符、带透明度或含非十六进制字符时返回 null。
 */
export function hexToRgb(hex: string): RgbColor | null {
  const match =
    typeof hex === 'string' && /^#?([\da-f]{3}|[\da-f]{6})$/i.exec(hex.trim());
  if (!match) {
    return null;
  }

  const digits = match[1];
  // 简写颜色的每一位代表一个通道，高低两位取同一数字。
  const fullHex =
    digits.length === 3
      ? digits.replace(/./g, (digit) => digit + digit)
      : digits;
  return {
    r: parseInt(fullHex.slice(0, 2), 16),
    g: parseInt(fullHex.slice(2, 4), 16),
    b: parseInt(fullHex.slice(4, 6), 16),
  };
}

/**
 * 将配置中的颜色字面量解析为 RGBA，供颜色校验、转换和样式回显共用。
 * Hex 在此入口必须带 #。rgb() 和 rgba() 使用逗号分隔的整数通道，
 * 超出范围的值直接判为无效，便于调用方保留原配置或使用默认值。
 *
 * @param value 待解析的配置值，支持 #RGB、#RRGGBB、rgb() 和 rgba()。
 * @returns 包含 alpha 的新对象，未指定透明度时 alpha 为 1。
 * 非字符串、非法颜色、未解析的 CSS 变量和颜色关键字均返回 null。
 */
export function parseColor(value: unknown): RgbaColor | null {
  if (typeof value !== 'string') {
    return null;
  }

  const color = value.trim();
  if (color.startsWith('#')) {
    const rgb = hexToRgb(color);
    return rgb && { ...rgb, alpha: 1 };
  }

  const match = /^(rgb|rgba)\(([^()]*)\)$/i.exec(color);
  if (!match) {
    return null;
  }

  // 去除每个分量两侧的空白，保留空字段以便后续判断格式是否完整。
  const parts = match[2].split(',').map((part) => part.trim());
  const hasAlpha = match[1].toLowerCase() === 'rgba';
  if (parts.length !== (hasAlpha ? 4 : 3)) {
    return null;
  }

  const channels = parts.slice(0, 3);
  // RGB 分量只接受十进制整数，避免小数或越界值进入 Hex 转换。
  if (
    !channels.every(
      (channel) => /^\d{1,3}$/.test(channel) && Number(channel) <= 255,
    )
  ) {
    return null;
  }
  // 允许 0、.5、0.5、1、1.0 等写法，拒绝空值和超出 [0, 1] 的透明度。
  if (hasAlpha && !/^(?:0|0?\.\d+|1(?:\.0+)?)$/.test(parts[3])) {
    return null;
  }

  const [r, g, b] = channels.map(Number);
  return { r, g, b, alpha: hasAlpha ? Number(parts[3]) : 1 };
}
