/*
 * 提供颜色校验、格式转换、亮度与对比度计算，以及主题色阶生成工具。
 * 生成品牌色和主按钮的 CSS 变量，更新全局样式并通知编辑器同步主题。
 */

import { generate } from '@ant-design/colors';
import { hexToRgb, parseColor } from '@wibetter/json-utils';

export { hexToRgb, parseColor };
export type { RgbColor, RgbaColor } from '@wibetter/json-utils';

/**
 * 判断输入能否直接用于主题色计算，与 parseColor 共用格式和范围校验。
 * 需要使用 CSS 自定义属性时，先通过 getCssVariableHex 读取当前作用域的实际颜色。
 *
 * @param value 来自配置或外部调用的原始值。
 * @returns 仅在值为有效的 #RGB、#RRGGBB、rgb() 或 rgba() 字符串时返回 true。
 */
export function isValidColor(value: unknown): boolean {
  return parseColor(value) !== null;
}

/**
 * 将同一颜色的不同写法规范为大写六位 Hex，便于比较主题配置和生成色板。
 * 只取 RGB 通道，不与背景混合。例如 `rgba(170,187,204,0.5)` 和 `#abc` 都得到 `#AABBCC`。
 *
 * @param value 可由 parseColor 解析的颜色字面量。
 * @returns 带 # 的六位颜色字符串，解析失败时返回 null。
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
 * 为带 -rgb 后缀的 CSS 变量生成通道列表，让使用方自行指定透明度。
 * 例如 `#abc` 会生成 `170, 187, 204`，可代入 `rgba(var(--brand-color-rgb), 0.5)`。
 *
 * @param value 待拆分的颜色，原有 alpha 不参与输出。
 * @returns 用逗号和空格分隔的三个十进制通道值，解析失败时返回 null。
 */
export function toRgbChannelString(value: string): string | null {
  const color = parseColor(value);
  return color && `${color.r}, ${color.g}, ${color.b}`;
}

// 亮度、对比度与色板

/**
 * 按 YIQ 亮度判断颜色深浅，供悬停色阶和按钮文字颜色选择使用。
 * 计算只考虑 RGB 分量，比较半透明颜色时需由调用方先确定实际背景。
 *
 * @param value 待判断的颜色字面量。
 * @param threshold 亮度分界值，取值尺度为 0 到 255，默认 128。
 * @returns 亮度严格低于分界值时返回 true，等于或高于时返回 false，颜色无效时返回 null。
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
 * 根据按钮背景的 YIQ 亮度选择文字颜色，供品牌色和独立按钮色共用。
 * 这里采用固定阈值做视觉选择。需要验证具体的对比度时可调用 getContrastRatio。
 *
 * @param background 按钮背景色，计算时忽略 alpha。
 * @param threshold 文字从白色切换到深灰色的亮度分界值，默认 175。
 * @returns 深色背景使用 #ffffff，浅色背景使用 #333333，背景色无效时返回 null。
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

/**
 * 将 sRGB 的单个通道转换为线性光强，供相对亮度公式加权。
 * 先将通道归一化，低亮度区间按比例换算，其余区间用幂函数还原。
 *
 * @param channel 已通过 parseColor 校验的 8 位通道值，范围为 0 到 255。
 * @returns 0 到 1 之间的线性分量。
 */
function linearizeChannel(channel: number): number {
  const s = channel / 255;
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

/**
 * 先将 RGB 分量线性化，再按各通道对视觉亮度的贡献计算相对亮度。
 * 此结果用于计算对比度，不能直接套用 isDarkColor 的 0 到 255 亮度阈值。
 *
 * @param value 待测颜色，计算时忽略 alpha。
 * @returns 0 到 1 之间的相对亮度，纯黑为 0，纯白为 1，解析失败时返回 null。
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
 * 根据两种颜色的相对亮度计算对比度，交换参数不影响结果。
 * 两个亮度值都加上 0.05 后再相除，使纯黑参与比较时也有有限的比值。
 *
 * @param first 第一种颜色，半透明色应先与实际背景合成后再比较。
 * @param second 第二种颜色，默认白色，供品牌色切换时检查白字可读性。
 * @returns 1 到 21 之间的比值，相同颜色为 1，任一颜色无效时返回 null。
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
 * 按 Ant Design 的生成规则创建十级色板，统一品牌色和主按钮色的取色顺序。
 * 数组下标从 0 开始，CSS 色阶从 1 开始，例如第 6 级主色对应 palette[5]。
 *
 * @param value 生成色板的基准色，会先转换为不含 alpha 的六位 Hex。
 * @returns 由浅到深排列的十个色值，无法解析基准色时返回 null。
 */
export function generateColorPalette(value: string): string[] | null {
  const hex = toHexColor(value);
  return hex ? generate(hex) : null;
}

// 浏览器中的 CSS 变量与样式

/**
 * 从元素的计算样式读取主题色，让浏览器先解析变量引用和作用域内的覆盖值。
 * 取色面板应传入自身的 DOM 节点，以便同一页面的不同编辑器显示各自的主题。
 *
 * @param name 包含前导双连字符的属性名，例如 `--brand-color`，无需包裹 var()。
 * @param element 读取颜色的元素，省略或传 null 时使用文档根元素。
 * @returns 大写六位 Hex。无 DOM、变量缺失或计算值无法解析时返回 null。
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
 * 按 id 复用样式标签，首次创建时追加到文档头部，后续只在样式变化时更新文本。
 * 缺少文档头部或同名元素并非 style 时直接返回，避免覆盖宿主页面的其他节点。
 *
 * @param id 用于定位样式标签的唯一标识。
 * @param css 完整的样式表文本，调用方负责生成有效的选择器和声明。
 * @param dataAttribute 可选的标记属性名，属性不存在时以空字符串补上。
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
/** 全局主题样式写入后在 document 上派发，编辑器收到通知后重新读取计算样式。 */
export const themeChangeEvent = 'json-editor:theme-change';

/**
 * 同时记录完整颜色和 RGB 通道，保证实色与带透明度的派生样式使用同一基准色。
 * 此方法就地修改传入的变量表，调用方在构造完整色板后再统一应用。
 *
 * @param variables 当前正在填充的 CSS 自定义属性表。
 * @param name 含前导双连字符的颜色属性名，通道属性会自动追加 -rgb。
 * @param hex 已由色板生成器校验并生成的 Hex 色值，必须可拆分为 RGB 通道。
 */
function addColor(variables: Variables, name: string, hex: string) {
  variables[name] = hex;
  variables[name + '-rgb'] = toRgbChannelString(hex)!;
}

/**
 * 为全局样式表或单个编辑器构造品牌色变量，本函数不写入 DOM。
 * 色阶及其 RGB 通道使用实际色值，悬停色指向第 5 或第 7 级。
 * 背景、边框、文字等语义变量由 theme.scss 在同一作用域内引用这些色阶。
 *
 * @param value 品牌基准色，同时用于选择悬停方向和按钮文字颜色。
 * @returns 含十级色阶、悬停引用和文字对比色的新变量表，基准色无效时返回 null。
 */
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
  // 将数组下标转换成 CSS 使用的 1 到 10 级编号。
  palette.forEach((hex, index) =>
    addColor(variables, '--brand-color-' + (index + 1), hex),
  );
  return variables;
}

/**
 * 为独立的主按钮色生成各交互状态所需的覆盖值，保留编辑器其他控件的品牌色。
 * levels 记录各状态对应的色阶编号，空后缀表示常态。常态和悬停态共用文字颜色。
 *
 * @param value 按钮基准色，作为按钮色板的第 6 级。
 * @returns 按钮背景色、RGB 通道和文字色组成的新变量表，基准色无效时返回 null。
 */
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

/**
 * 把一组全局主题变量序列化为 :root 规则，并通知已挂载的编辑器同步主题。
 * 品牌和按钮各用一张样式表，因而清空按钮覆盖时可以保留品牌设置和宿主内联样式。
 * 没有 document 时跳过写入和事件派发。
 *
 * @param id 当前主题样式表的固定标识，同一标识的规则会整体替换。
 * @param variables 由主题计算函数生成的属性表，空表会清除该规则的所有声明。
 */
function applyVariables(id: string, variables: Variables) {
  if (typeof document === 'undefined') return;
  // 保留 var() 引用，供浏览器在样式生效时解析对应色阶。
  const css = Object.entries(variables)
    .map(([key, value]) => key + ': ' + value + ';')
    .join('\n');
  upsertStyleTag(id, ':root {\n' + css + '\n}', 'data-json-editor-theme');
  document.dispatchEvent(new Event(themeChangeEvent));
}

/**
 * 更新全局品牌色及其派生色阶，通知使用全局主题的编辑器刷新。
 * 已独立设置的按钮色和实例品牌色会继续生效。与白色的对比度低于 3 时
 * 只输出可读性提示，仍应用传入的有效颜色。
 *
 * @param value 品牌色，支持 #RGB、#RRGGBB、rgb() 和 rgba()。
 * 空字符串或非法颜色会保留现有主题，且不会触发主题变更事件。
 */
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

/**
 * 独立更新全局主按钮的背景色、交互状态和文字颜色。
 * 设置成功后，后续的全局品牌色切换会保留这组按钮颜色，直到显式清除覆盖。
 *
 * @param value 有效的颜色字面量，格式与 setBrandColor 一致。传入 null 会清空按钮
 * 样式表中的覆盖值，使按钮重新跟随当前品牌色。无效字符串会保留上次设置。
 */
export function setPrimaryButtonColor(value: string | null): void {
  const variables = value === null ? {} : primaryButtonVariables(value);
  if (variables) applyVariables('json-editor-button-vars', variables);
}

/** 将颜色解析、色板计算和全局主题设置汇总到同一对象，方法行为与各自的具名导出一致。 */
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
