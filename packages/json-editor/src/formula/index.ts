/*
 * 公式模块的统一入口。编辑器与事件配置使用严格的编译接口报告错误，
 * 字段联动和宿主使用容错求值接口，避免单条错误公式中断渲染。
 */

import type { JSONStore } from '$types/index';
import { compile, isReservedKey, readPlaceholder } from './compile';
import type { FormulaOptions, FormulaMode } from './options';
import { sourcePosition } from '../utils/sourcePosition';
import type { Evaluate } from './functions';
import { fieldExpressionScope } from './scope';

export type { FormulaOptions, FormulaFunction, FormulaMode } from './options';
export { trialContext } from './options';
export { expressionReferences } from './compile';
export { formulaGroups } from './functions';
export { expressionScope, fieldExpressionScope, trialSnapshot } from './scope';

// 按原文缓存求值函数或编译错误。缓存不持有表单数据，也不缓存任何一行的计算结果。
const cache = new Map<string, Evaluate | Error>();
const maxLength = 4096;

/**
 * 保存草稿时只需调用本方法校验语法。试算时再把当前数据传给返回的函数。
 * 限制单条公式长度与缓存条数，避免大量不同的输入一直占用内存。
 */
export function compileExpression(
  source: string,
  options?: FormulaOptions,
  mode: FormulaMode = 'expression',
): Evaluate {
  if (typeof source !== 'string' || source.length > maxLength)
    throw Error('单条公式最多支持 ' + maxLength + ' 个字符');
  // 扩展钩子可能依赖动态权限或闭包。只缓存不依赖实例的内置编译结果。
  if (
    options?.compile ||
    options?.functions ||
    (mode === 'template' && options?.filters)
  ) {
    const compileDefault = (code: string) => {
      if (typeof code !== 'string' || code.length > maxLength)
        throw Error('单条公式最多支持 ' + maxLength + ' 个字符');
      return compile(code, options, mode);
    };
    const compiled = options.compile
      ? options.compile(source, { mode, compileDefault })
      : compileDefault(source);
    if (typeof compiled !== 'function') throw Error('公式编译器须返回求值函数');
    return compiled;
  }
  let evaluate = cache.get(source);
  if (!evaluate) {
    try {
      evaluate = compile(source);
    } catch (error) {
      evaluate = error instanceof Error ? error : Error('无效公式');
    }
    if (cache.size >= 256) cache.delete(cache.keys().next().value!);
    cache.set(source, evaluate);
  }
  if (evaluate instanceof Error) throw evaluate;
  return evaluate;
}

/** 转换为原始模板中的绝对位置，避免修改内置缓存中的错误对象。 */
function shifted(error: unknown, start: number): never {
  const cause = error as Error & { offset?: number; pos?: number };
  throw Object.assign(new SyntaxError(cause.message), {
    offset: start + (cause.offset ?? cause.pos ?? 0),
  });
}

export function fieldError(path: string, text: string, error: unknown) {
  const cause = error as Error & { offset?: number; pos?: number };
  const offset = cause.offset ?? cause.pos;
  const position =
    offset === undefined ? '' : ' · ' + sourcePosition(text, offset).label;
  return Object.assign(new Error(path + ' ' + cause.message + position), {
    path,
    offset,
  });
}

/** 编辑光标和模板校验共用相同的占位符边界，跳过注释与引号中的右花括号。 */
export function* templateParts(text: string) {
  let open = text.indexOf('${');
  while (open >= 0) {
    const start = open + 2;
    let source: string;
    try {
      source = readPlaceholder(text.slice(start, start + maxLength + 1));
    } catch (error) {
      shifted(error, start);
    }
    const end = start + source.length + 1;
    yield { source, start: open, end };
    open = text.indexOf('${', end);
  }
}

/** 编译时只检查语法和作用域。试算纯占位符保留类型，混合文本按顺序拼接。 */
export function compileTemplate(
  text: string,
  options?: FormulaOptions,
  inspect?: (source: string) => void,
): Evaluate {
  options?.validateTemplate?.(text);
  const parts: Evaluate[] = [];
  let last = 0;
  for (const { source, start, end } of templateParts(text)) {
    try {
      const evaluate = compileExpression(source, options, 'template');
      inspect?.(source);
      if (start === 0 && end === text.length) return evaluate;
      const prefix = text.slice(last, start);
      parts.push((data) => prefix + String(evaluate(data)));
      last = end;
    } catch (error) {
      shifted(error, start + 2);
    }
  }
  return (data) => parts.map((read) => read(data)).join('') + text.slice(last);
}

export function validateTemplateExpressions(
  text: string,
  options?: FormulaOptions,
  inspect?: (source: string) => void,
) {
  compileTemplate(text, options, inspect);
}

/** 计算一条公式。空公式返回 false，语法错误、字段缺失等失败情况返回空字符串。 */
export function evalExpression(
  expression: string,
  data: any,
  options?: FormulaOptions,
) {
  if (!expression) return false;
  try {
    return compileExpression(expression, options)(data);
  } catch {
    return '';
  }
}

/**
 * 每次渲染一个字段时创建一个求值入口。首次遇到 onShow 或 typeOn 才读取数据，
 * 同一轮渲染中的两个条件可以共用作用域，下一轮渲染会重新读取最新的表单值。
 */
export function createFieldEvaluator(store: JSONStore, keyRoute: string) {
  let context: ReturnType<typeof fieldExpressionScope>;
  return (source: string) => {
    if (!context) context = fieldExpressionScope(store, keyRoute);
    return evalExpression(source, context, store.options?.formula);
  };
}

/** 将以 On 或 Expr 结尾的公式属性求值后写回当前配置，例如 readOnlyOn 生成 readOnly。 */
export function getExprProperties(
  schema: any,
  data: any,
  ignoreList: string[] = ['name'],
) {
  for (const key of Object.getOwnPropertyNames(schema)) {
    const match = /^(.+)(On|Expr)$/.exec(key);
    if (!match || ignoreList.includes(key) || isReservedKey(match[1])) continue;
    const source = schema[key];
    if (typeof source === 'string' && source) {
      schema[match[1]] = evalExpression(source, data || {});
    }
  }
  return schema;
}
