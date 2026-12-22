/*
 * 解析 CSS 边框简写和分边属性，支持按方向读取、局部修改以及合并相同的四边声明。
 */

const sides = ['top', 'right', 'bottom', 'left'] as const;
const attributes = ['width', 'style', 'color'] as const;
type Side = (typeof sides)[number] | 'all';
type Attribute = (typeof attributes)[number];
type Border = Partial<Record<Attribute, string>>;
type Styles = Record<string, any>;
const cssKey =
  /^border(?:-?(top|right|bottom|left))?(?:-?(width|style|color))?$/i;
const lineStyle =
  /^(none|hidden|dotted|dashed|solid|double|groove|ridge|inset|outset)$/i;
const lineWidth = /^(?:[+.\d]|thin$|medium$|thick$|(?:calc|min|max|clamp)\()/i;

/** 将方向或属性的首字母大写，以拼接 borderTop、borderLeftColor 等样式键。 */
function capitalize(name: string) {
  return name[0].toUpperCase() + name.slice(1);
}

/** 只按括号外的空白拆分，保留 rgb、calc 和嵌套 var 中的空格。 */
function cssValues(value: unknown) {
  const text = String(value ?? '').trim();
  const values: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < text.length; i++) {
    if (text[i] === '(') depth++;
    if (text[i] === ')') depth--;
    if (!depth && /\s/.test(text[i])) {
      if (i > start) values.push(text.slice(start, i));
      start = i + 1;
    }
  }
  if (start < text.length) values.push(text.slice(start));
  return values;
}

/** 从单边简写中提取粗细、线型和颜色，三段式首位的 CSS 变量按粗细处理。 */
function parseBorder(value: unknown): Border {
  const border: Border = {};
  const tokens = cssValues(value);
  tokens.forEach((token, index) => {
    // 完整简写按粗细、线型、颜色写入，第一项也可以是 CSS 变量。
    const variableWidth =
      tokens.length === 3 && index === 0 && /^var\(/i.test(token);
    if (lineStyle.test(token)) border.style = token;
    else if (lineWidth.test(token) || variableWidth)
      border.width = normalize('width', token);
    else border.color = token;
  });
  return border;
}

/** 为非零的无单位数字宽度补上 px，清空的属性返回 undefined。 */
function normalize(key: Attribute, value: unknown) {
  const text = String(value ?? '').trim();
  if (key === 'width' && /^(?:\d+\.?\d*|\.\d+)$/.test(text) && Number(text))
    return text + 'px';
  return text || undefined;
}

/** 按声明顺序展开 CSS。简写替换整条边，细分属性只覆盖对应分量。 */
function expand(value: Styles) {
  const rest = { ...value };
  const edges: Border[] = sides.map(() => ({}));
  for (const [name, declaration] of Object.entries(rest)) {
    const match = cssKey.exec(name);
    if (!match) continue;
    delete rest[name];
    const side = match[1]?.toLowerCase();
    const key = match[2]?.toLowerCase() as Attribute | undefined;
    if (!key) {
      const border = parseBorder(declaration);
      sides.forEach((dir, i) => {
        if (!side || dir === side) edges[i] = { ...border };
      });
    } else if (side) {
      const i = sides.findIndex((dir) => dir === side);
      edges[i][key] = normalize(key, declaration);
    } else {
      // borderWidth、borderStyle、borderColor 支持上右下左的一至四值写法。
      const [top, right = top, bottom = top, left = right] =
        cssValues(declaration);
      [top, right, bottom, left].forEach((part, i) => {
        edges[i][key] = normalize(key, part);
      });
    }
  }
  return { edges, rest };
}

/** “全部”模式按属性回显四边的共同值。 */
export function readThemeBorder(value: Styles, side: Side): Border {
  const { edges } = expand(value);
  if (side !== 'all') return edges[sides.indexOf(side)];
  const common: Border = {};
  for (const key of attributes) {
    if (edges.every((edge) => edge[key] === edges[0][key]))
      common[key] = edges[0][key];
  }
  return common;
}

/** 从最新值修改指定边。四边相同只写一个 border，清空后不保留空声明。 */
export function themeBorderValue(
  value: Styles,
  edit?: { side: Side; key: Attribute; value?: string | number },
): Styles {
  const { edges, rest } = expand(value);
  if (edit) {
    sides.forEach((side, i) => {
      if (edit.side === 'all' || edit.side === side)
        edges[i][edit.key] = normalize(edit.key, edit.value);
    });
  }
  /** 仅在简写可无损还原各分量时合并输出，否则按属性分别写入。 */
  function write(name: string, edge: Border) {
    const shorthand = attributes
      .map((key) => edge[key])
      .filter(Boolean)
      .join(' ');
    if (!shorthand) return;
    // 只设置了 CSS 变量等无法从简写还原的值时，使用明确的属性名。
    const parsed = parseBorder(shorthand);
    if (attributes.every((key) => parsed[key] === edge[key])) {
      rest[name] = shorthand;
    } else {
      for (const key of attributes) {
        if (edge[key]) rest[name + capitalize(key)] = edge[key];
      }
    }
  }
  if (
    edges.every((edge) =>
      attributes.every((key) => edge[key] === edges[0][key]),
    )
  )
    write('border', edges[0]);
  else sides.forEach((side, i) => write('border' + capitalize(side), edges[i]));
  return rest;
}
