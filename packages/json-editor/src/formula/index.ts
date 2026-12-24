/*
 * 公式模块的统一入口。编辑器与事件配置使用严格的编译接口报告错误，
 * 字段联动和宿主使用容错求值接口，避免单条错误公式中断渲染。
 */

import type { JSONStore } from '$types/index';
import { compile, isReservedKey, readPlaceholder } from './compile';
import type { Evaluate } from './functions';
import { fieldExpressionScope } from './scope';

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
export function compileExpression(source: string): Evaluate {
  if (typeof source !== 'string' || source.length > maxLength)
    throw Error('单条公式最多支持 ' + maxLength + ' 个字符');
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

/**
 * 逐个校验事件参数中的 ${...}，只编译公式，保留原始文本供应用在事件发生时使用。
 * 每次最多扫描一条公式和结束符，避免对过长的参数进行无界解析。
 */
export function validateTemplateExpressions(
  text: string,
  inspect?: (source: string) => void,
) {
  let open = text.indexOf('${');
  while (open >= 0) {
    const start = open + 2;
    const source = readPlaceholder(text.slice(start, start + maxLength + 1));
    compileExpression(source);
    inspect?.(source);
    open = text.indexOf('${', start + source.length + 1);
  }
}

/** 计算一条公式。空公式返回 false，语法错误、字段缺失等失败情况返回空字符串。 */
export function evalExpression(expression: string, data: any) {
  if (!expression) return false;
  try {
    return compileExpression(expression)(data);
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
    return evalExpression(source, context);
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
