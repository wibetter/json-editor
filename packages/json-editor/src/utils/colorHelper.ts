import { generate } from '@ant-design/colors';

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

/**
 * 按 parseColor 的格式及分量范围检查未知输入。
 * 仅接受工具支持的四种字符串格式，颜色关键字和 CSS 变量需要先转换。
 */
export function isValidColor(value: unknown): boolean {
  return parseColor(value) !== null;
}

/**
 * 将支持的颜色统一转换为大写六位 Hex，例如 #abc 转为 #AABBCC。
 * 透明度不编码进结果，解析失败时返回 null。
 */
export function toHexColor(value: string): string | null {
  const color = parseColor(value);
  if (!color) {
    return null;
  }
  // 每个通道固定占两位，低于 16 时保留前导零。
  const digits = [color.r, color.g, color.b].map((channel) =>
    channel.toString(16).padStart(2, '0'),
  );
  return '#' + digits.join('').toUpperCase();
}

/**
 * 将颜色转换为逗号分隔的三个通道值，例如 "170, 187, 204"，无效输入返回 null。
 * 不包含 rgb() 外壳，便于在 CSS 中使用 rgba(var(--brand-color-rgb), 0.5)。
 */
export function toRgbChannelString(value: string): string | null {
  const color = parseColor(value);
  return color && `${color.r}, ${color.g}, ${color.b}`;
}

// 亮度、对比度与色板

/**
 * 用 YIQ 加权亮度判断颜色深浅，亮度低于 threshold 时返回 true。
 * 亮度范围为 0 到 255，默认阈值为 128，颜色无法解析时返回 null。
 */
export function isDarkColor(value: string, threshold = 128): boolean | null {
  const color = parseColor(value);
  if (!color) {
    return null;
  }
  const { r, g, b } = color;
  return (299 * r + 587 * g + 114 * b) / 1000 < threshold;
}

/**
 * 按背景的 YIQ 亮度在白字和深灰字之间选择，默认使用按钮阈值 175。
 * 非法背景色返回 null。此规则不保证最低可读性，需要定量比较时使用 getContrastRatio。
 */
export function getTextColorForBackground(
  background: string,
  threshold = 175,
): string | null {
  const dark = isDarkColor(background, threshold);
  if (dark === null) {
    return null;
  }
  return dark ? '#ffffff' : '#333333';
}

/** 将 8 位 sRGB 通道归一化并消除非线性编码，得到计算相对亮度所需的线性分量。 */
function linearizeChannel(channel: number): number {
  const s = channel / 255;
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

/**
 * 线性化 RGB 分量后按视觉权重计算相对亮度，黑色为 0，白色为 1。
 * 用于计算对比度，数值范围与 isDarkColor 使用的 YIQ 亮度不同。
 */
export function getRelativeLuminance(value: string): number | null {
  const color = parseColor(value);
  if (!color) {
    return null;
  }
  const { r, g, b } = color;
  return (
    0.2126 * linearizeChannel(r) +
    0.7152 * linearizeChannel(g) +
    0.0722 * linearizeChannel(b)
  );
}

/**
 * 按较亮和较暗颜色的相对亮度计算对比度，交换参数不影响结果。
 * 省略第二种颜色时与白色比较。有效结果在 1 到 21 之间，任一颜色无效则返回 null。
 */
export function getContrastRatio(
  first: string,
  second = '#ffffff',
): number | null {
  const a = getRelativeLuminance(first);
  const b = getRelativeLuminance(second);
  if (a === null || b === null) {
    return null;
  }
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

/**
 * 按 Ant Design 规则生成十级色板，第 6 级（下标 5）为主色。
 * 先规范化输入再生成浅色和深色变体，颜色无效时返回 null。
 */
export function generateColorPalette(value: string): string[] | null {
  const hex = toHexColor(value);
  return hex ? generate(hex) : null;
}

// 浏览器中的 CSS 变量与样式

/**
 * 读取指定元素（默认文档根元素）上的颜色变量，如 --brand-color，并规范为大写六位 Hex。
 * 无 DOM、变量缺失或值不是受支持的颜色时返回 null。
 */
export function getCssVariableHex(
  name: string,
  element?: Element | null,
): string | null {
  if (
    typeof document === 'undefined' ||
    typeof getComputedStyle === 'undefined'
  ) {
    return null;
  }
  const value = getComputedStyle(
    element || document.documentElement,
  ).getPropertyValue(name);
  return toHexColor(value);
}

/**
 * 按 id 在文档头部创建或更新 style 标签，可为其补充指定的数据属性。
 * 相同内容不会重写文本节点，无 DOM 或同名元素不是 style 时跳过写入。
 */
export function upsertStyleTag(
  id: string,
  css: string,
  dataAttribute?: string,
): void {
  if (typeof document === 'undefined' || !document.head) {
    return;
  }

  const existing = document.getElementById(id);
  if (existing && existing.tagName !== 'STYLE') {
    return;
  }
  const style = existing || document.createElement('style');
  if (dataAttribute && !style.hasAttribute(dataAttribute)) {
    style.setAttribute(dataAttribute, '');
  }
  if (style.textContent !== css) {
    style.textContent = css;
  }
  if (!existing) {
    style.id = id;
    document.head.appendChild(style);
  }
}

// 品牌色与按钮色。全局切换与局部主题共用一份计算逻辑，语义别名由 theme.scss 维护。
type Variables = Record<string, string>;
export const themeChangeEvent = 'json-editor:theme-change';

function addColor(variables: Variables, name: string, hex: string) {
  variables[name] = hex;
  variables[name + '-rgb'] = toRgbChannelString(hex)!;
}

export function brandVariables(value: string): Variables | null {
  const palette = generateColorPalette(value);
  if (!palette) return null;
  // 按演示页的亮度规则，深色悬停时变浅，浅色悬停时加深。
  const hover = isDarkColor(value) ? 5 : 7;
  const variables: Variables = {
    '--brand-color-hover': 'var(--brand-color-' + hover + ')',
    '--brand-color-hover-rgb': 'var(--brand-color-' + hover + '-rgb)',
    '--je-brand-contrast': getTextColorForBackground(palette[5])!,
  };
  palette.forEach((hex, index) =>
    addColor(variables, '--brand-color-' + (index + 1), hex),
  );
  return variables;
}

export function primaryButtonVariables(value: string): Variables | null {
  const palette = generateColorPalette(value);
  if (!palette) return null;
  const text = getTextColorForBackground(palette[5])!;
  const variables: Variables = {
    '--color-button-primary-color': text,
    '--color-button-primary-color-hover': text,
  };
  const levels = {
    '': 6,
    '-hover': isDarkColor(value) ? 5 : 7,
    '-active': 7,
    '-tint': 1,
    '-disabled': 3,
    '-secondary': 5,
    '-secondary-hover': 4,
    '-secondary-disabled': 2,
  };
  for (const [suffix, level] of Object.entries(levels)) {
    addColor(variables, '--color-button-primary' + suffix, palette[level - 1]);
  }
  return variables;
}

// 独立样式表使恢复跟随时无需修改宿主页面的 style 属性。
function applyVariables(id: string, variables: Variables) {
  if (typeof document === 'undefined') return;
  const css = Object.entries(variables)
    .map(([key, value]) => key + ': ' + value + ';')
    .join('\n');
  upsertStyleTag(id, ':root {\n' + css + '\n}', 'data-json-editor-theme');
  document.dispatchEvent(new Event(themeChangeEvent));
}

/** 更新全局品牌色。空值和非法颜色保留上次设置。 */
export function setBrandColor(value: string): void {
  const variables = brandVariables(value);
  if (!variables) return;
  const contrast = getContrastRatio(value);
  if (contrast !== null && contrast < 3) {
    console.warn(
      `[ColorHelper] 品牌色 ${value} 与白色的对比度为 ${contrast.toFixed(2)}:1，使用白字时可能难以辨认。`,
    );
  }
  applyVariables('json-editor-brand-vars', variables);
}

/** 独立设置全局主按钮色，传入 null 恢复跟随品牌色。 */
export function setPrimaryButtonColor(value: string | null): void {
  const variables = value === null ? {} : primaryButtonVariables(value);
  if (variables) applyVariables('json-editor-button-vars', variables);
}

export const ColorHelper = {
  hexToRgb,
  parseColor,
  isValidColor,
  toHexColor,
  toRgbChannelString,
  isDarkColor,
  getTextColorForBackground,
  getRelativeLuminance,
  getContrastRatio,
  generateColorPalette,
  getCssVariableHex,
  upsertStyleTag,
  setBrandColor,
  setPrimaryButtonColor,
};
