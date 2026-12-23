import { jsonOffset } from '$utils/sourcePosition';

/** 源码视图和字段工具栏共享解析与根类型检查。类型不匹配时定位根值，不将它标成语法错误。 */
export function parseDraft(text: string, kind?: string) {
  let value;
  try {
    value = JSON.parse(text);
  } catch (error: any) {
    return { error: error.message as string, offset: jsonOffset(error, text) };
  }
  const actual =
    value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value;
  const expected = kind === 'schema' ? 'object' : kind;
  if (expected && expected !== actual)
    return {
      error: '根值应为 ' + expected + '，实际为 ' + actual,
      offset: text.search(/\S/),
    };
  if (kind === 'schema' && typeof value.type !== 'string')
    return { error: 'Schema 缺少 type 字段' };
  return { value };
}

/** 仅用于校验通过的 JSON。字符串、转义和数字均视为不可拆分的原始词元，保留重复键与原始顺序。 */
const tokens = /"(?:\\[\s\S]|[^"\\])*"|[^\s,{}[\]:"]+|\S/g;
export function indentJson(text: string) {
  let depth = 0,
    previous = '',
    result = '';
  for (const word of text.match(tokens) ?? []) {
    const closing = word === '}' || word === ']';
    const opening = previous === '{' || previous === '[';
    if (closing) depth--;
    if (previous === ':') result += ' ';
    else if (previous === ',' || opening !== closing)
      result += '\n' + '  '.repeat(depth);
    result += word;
    if (word === '{' || word === '[') depth++;
    previous = word;
  }
  return result;
}

/** 只折叠指定深度的容器内部。忽略字符串中的括号，范围互不重叠，单行压缩对象同样可折叠。 */
export function foldRanges(text: string, level: number) {
  const ranges: { start: number; end: number }[] = [];
  const stack: number[] = [];
  for (const token of text.matchAll(tokens)) {
    const index = token.index!;
    const word = token[0];
    if (word === '{' || word === '[') stack.push(index + 1);
    if (word === '}' || word === ']') {
      const start = stack.pop()!;
      if (stack.length === level && index - start >= 2)
        ranges.push({ start, end: index });
    }
  }
  return ranges;
}
