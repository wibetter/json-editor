import list from 'postcss/lib/list';
import type { CssObject } from '@wibetter/json-utils';

const important = /\s*!important\s*$/i;

/** 只有选择器、条件规则和 !important 需要样式表。普通字段继续使用 React 行内样式。 */
export function needsStyleSheet(style?: CssObject): style is CssObject {
  return (
    !!style &&
    Object.values(style).some(
      (value) =>
        (value !== null && typeof value === 'object') ||
        (typeof value === 'string' && important.test(value)),
    )
  );
}

/** 每个逗号分支都必须从当前区域开始。禁止从区域本身跳转到相邻字段。 */
export function childSelectors(parent: string, selector: string): string[] {
  return list.comma(selector).flatMap((part) => {
    if (!part || /[{};]|\/\*/.test(part) || /^[+~@]/.test(part)) return [];
    const anchor = /^(?:root(?=$|[\s.:#\[>])|&)/.exec(part);
    if (!anchor) return [parent + ' ' + part];
    const suffix = part.slice(anchor[0].length);
    if (/[+~]/.test(suffix)) return [];
    return [parent + suffix];
  });
}

/** 用浏览器的单规则接口和 setProperty 写入样式，避免把用户输入拼成全局样式表。 */
export function applyStyleRules(
  sheet: CSSStyleSheet | CSSGroupingRule,
  selector: string,
  styles: CssObject,
) {
  let declaration: CSSStyleDeclaration | undefined;
  for (const [key, value] of Object.entries(styles)) {
    if (value == null || key.startsWith('$$') || Array.isArray(value)) continue;
    if (typeof value === 'object') {
      declaration = undefined;
      if (key.startsWith('@')) {
        if (!/^@(media|supports|container)\s+[^{};]+$/i.test(key)) continue;
        const group = insert(sheet, key) as CSSGroupingRule | undefined;
        if (group) applyStyleRules(group, selector, value);
      } else {
        for (const child of childSelectors(selector, key)) {
          applyStyleRules(sheet, child, value);
        }
      }
      continue;
    }
    if (!declaration) {
      const rule = insert(sheet, selector) as CSSStyleRule | undefined;
      if (!rule) return;
      declaration = rule.style;
      if (!declaration) return;
    }
    const property = key.startsWith('--')
      ? key
      : key.replace(/[A-Z]/g, '-$&').toLowerCase().replace(/^ms-/, '-ms-');
    const text = String(value);
    declaration.setProperty(
      property,
      text.replace(important, ''),
      important.test(text) ? 'important' : '',
    );
  }
}

function insert(sheet: CSSStyleSheet | CSSGroupingRule, selector: string) {
  try {
    const index = sheet.insertRule(selector + '{}', sheet.cssRules.length);
    return sheet.cssRules[index];
  } catch {
    // 浏览器不支持的选择器或条件只跳过当前规则，其他字段仍可正常编辑。
    return undefined;
  }
}
