export type RgbColor = { r: number; g: number; b: number };
export type RgbaColor = RgbColor & { alpha: number };

// 颜色解析与转换

/**
 * 将三位或六位 Hex 拆成 0 到 255 的 RGB 分量，格式无效时返回 null。
 * 单独调用时允许省略 #，例如 abc 和 #abc 都会得到 170、187、204。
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
 * 解析 #RGB、#RRGGBB 及逗号分隔的 rgb()、rgba()，非法格式或分量越界时返回 null。
 * 返回的 alpha 在未指定时为 1。六位 Hex、亮度、对比度和色板计算均忽略该透明度。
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
