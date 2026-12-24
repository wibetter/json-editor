import {
  compileExpression,
  expressionReferences,
  fieldError,
  type FormulaMode,
} from '../../formula';
import type { ActionCatalog } from './catalog';
import type { ComponentAction } from './types';
import { EventConfigValidator } from './validation';
import { fieldsFor, validateFields } from './parameters';

export interface FlowContext {
  locals?: string[];
  inLoop?: boolean;
  previous?: ComponentAction[];
  path?: string;
  original?: ComponentAction[];
  /** 清理已失效的动作时，允许逐条移除其他失效引用。 */
  removing?: boolean;
}

export function loopNames(args?: Record<string, unknown>) {
  return [String(args?.itemVar ?? 'item'), String(args?.indexVar ?? 'index')];
}

function identifier(name: string) {
  return (
    EventConfigValidator.isValidName(name) &&
    /^[$_\p{ID_Start}][$\p{ID_Continue}]*$/u.test(name)
  );
}

/** 先收集整棵树中的声明，再逐条检查可见性，避免把尚未产生或其他分支的输出当成事件输入。 */
export function validateSequence(
  actions: ComponentAction[],
  catalog: ActionCatalog,
  context: FlowContext = {},
) {
  const outputs = new Set<string>();
  const locals = new Set<string>();
  function collect(list: ComponentAction[]) {
    if (!Array.isArray(list)) return;
    for (const action of list) {
      if (!action) continue;
      if (action.outputVar) outputs.add(action.outputVar);
      const flow = catalog.actions.get(action.actionType)?.flow;
      if (flow === 'loop') {
        loopNames(action.args).forEach((name) => locals.add(name));
        collect(action.actions ?? []);
      } else if (
        (flow === 'condition' || flow === 'parallel') &&
        Array.isArray(action.branches)
      )
        action.branches.forEach((branch) => collect(branch?.actions));
    }
  }
  collect(actions);
  collect(context.original ?? []);
  function sequence(
    list: ComponentAction[],
    path: string,
    visible: Set<string>,
    local: Set<string>,
    inLoop: boolean,
  ) {
    if (!Array.isArray(list)) throw Error(path + ' 须为动作数组');
    function inspect(source: string, mode: FormulaMode = 'template') {
      if (!outputs.size && !locals.size) return;
      for (const [root, scope, key] of catalog.formula?.references?.(
        source,
        mode,
      ) ?? expressionReferences(source)) {
        if (
          root === 'event' &&
          scope === 'data' &&
          outputs.has(key) &&
          !visible.has(key)
        )
          throw Error('动作结果不在当前作用域：' + key);
        if (locals.has(root) && !local.has(root))
          throw Error('循环变量不在当前作用域：' + root);
      }
    }
    function condition(value: unknown, field: string) {
      if (value === undefined || typeof value === 'boolean' || value === '')
        return;
      try {
        if (typeof value !== 'string') throw Error('请输入条件表达式');
        compileExpression(value, catalog.formula);
        inspect(value, 'expression');
      } catch (error) {
        throw fieldError(field, String(value), error);
      }
    }
    list.forEach((action, i) => {
      const here = (list === actions && context.path) || path + '[' + i + ']';
      const option = catalog.actions.get(action?.actionType);
      if (
        !option &&
        (context.removing ||
          (!catalog.strict && context.original?.includes(action)))
      )
        return;
      if (!option)
        throw Error(here + '.actionType 动作未登记：' + action?.actionType);
      const { flow } = option;
      const target = catalog.targetError(
        option,
        action.componentId,
        action.targetRows,
      );
      if (target && !context.removing) throw Error(here + '.' + target);
      validateFields(
        fieldsFor(option),
        action.args ?? {},
        here + '.args',
        catalog.formula,
      );
      EventConfigValidator.validateArgument(
        action.args,
        here + '.args',
        catalog.formula,
        inspect,
      );
      for (const key of [
        'expression',
        'stopPropagation',
        'preventDefault',
      ] as const)
        condition(action[key], here + '.' + key);
      if ((flow === 'break' || flow === 'continue') && !inLoop)
        throw Error(here + ' 只能在循环体内跳出或继续循环');
      if (flow === 'loop') {
        const names = loopNames(action.args);
        if (
          names.some((name) => !identifier(name) || name === 'event') ||
          names[0] === names[1]
        )
          throw Error(
            here + '.args.itemVar / indexVar 循环变量须为不同的标识符',
          );
        if (!action.actions?.length)
          throw Error(here + '.actions 请添加循环体动作');
        sequence(
          action.actions,
          here + '.actions',
          new Set(visible),
          new Set(Array.from(local).concat(names)),
          true,
        );
      } else if (flow === 'condition' || flow === 'parallel') {
        const branches = action.branches;
        if (!Array.isArray(branches) || !branches.length)
          throw Error(here + '.branches 请添加分支');
        branches.forEach((branch, j) => {
          const at = here + '.branches[' + j + ']';
          if (!branch?.actions?.length)
            throw Error(at + '.actions 请添加分支动作');
          if (flow === 'condition') {
            const source = branch.expression;
            if (
              (source === undefined || String(source).trim() === '') &&
              j !== branches.length - 1
            )
              throw Error(at + '.expression 只有最后一个分支可以省略条件');
            condition(source, at + '.expression');
          }
          sequence(
            branch.actions,
            at + '.actions',
            new Set(visible),
            local,
            flow === 'condition' && inLoop,
          );
        });
      }
      if (action.outputVar) {
        if (!identifier(action.outputVar))
          throw Error(here + '.outputVar 输出变量名须为可用标识符');
        visible.add(action.outputVar);
      }
    });
  }
  sequence(
    actions,
    'actions',
    new Set(
      context.previous?.flatMap((item) =>
        item.outputVar ? [item.outputVar] : [],
      ),
    ),
    new Set(context.locals),
    !!context.inLoop,
  );
}
