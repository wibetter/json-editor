import type { FormulaVariable } from '../renderers/InputFormula/variables';
import type { Evaluate } from './functions';

export type FormulaMode = 'expression' | 'template';

/** 只接受实例显式提供的函数。普通函数不会开放箭头函数语法。 */
export interface FormulaFunction {
  parameters?: string;
  evaluate: (...args: any[]) => unknown;
  allowArrow?: boolean;
}

export interface FormulaOptions {
  functions?: Record<string, FormulaFunction>;
  /** 过滤器仅在模板占位符中可用。 */
  filters?: Record<string, (input: any) => unknown>;
  variables?: FormulaVariable[];
  /** 只在用户展开或刷新试算面板时读取。 */
  trialContext?:
    | Record<string, unknown>
    | ((info: {
        eventName?: string;
        keyRoute?: string;
      }) => Record<string, unknown>);
  /** 宿主可扩展语法，未处理的输入交回当前实例的 Acorn 编译器。 */
  compile?: (
    source: string,
    context: {
      mode: FormulaMode;
      compileDefault: (source: string) => Evaluate;
    },
  ) => Evaluate;
  /** 附加的模板约束，失败时抛出带有从零开始的 offset 的错误。 */
  validateTemplate?: (text: string) => void;
  /** 使用非 Acorn 语法时提供静态引用路径，供嵌套动作检查作用域。 */
  references?: (source: string, mode: FormulaMode) => string[][];
}

/** 合并试算数据的副本，保留已有的表单或事件上下文及变量来源。 */
export function trialContext(
  snapshot: { text: string; sources: Record<string, string> },
  options: FormulaOptions | undefined,
  info: { eventName?: string; keyRoute?: string },
) {
  const provider = options?.trialContext;
  if (!provider) return snapshot;
  const extra = typeof provider === 'function' ? provider(info) : provider;
  const data = JSON.parse(snapshot.text);
  const sources = { ...snapshot.sources };
  for (const key of Object.keys(extra)) sources[key] = '实例试算数据';
  const merged = { ...data, ...extra };
  if (info.eventName && extra.event && typeof extra.event === 'object')
    merged.event = { ...data.event, ...extra.event };
  return { text: JSON.stringify(merged, null, 2), sources };
}
