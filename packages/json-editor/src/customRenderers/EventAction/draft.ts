/*
 * 在事件动作对象与弹窗草稿之间转换，保留尚未完成的输入。
 * 提交时校验目标、参数、输出变量和条件公式，按动作协议整理固定字段与动态参数行。
 */

import {
  fieldsFor,
  openField,
  readFields,
  readValue,
  valueDraft,
  type ValueDraft,
} from './parameters';
export type { ValueDraft } from './parameters';
import cloneDeep from 'lodash/cloneDeep';
import { validateSequence, type FlowContext } from './flow';
import { EventConfigValidator } from './validation';
import type { ActionBranch, ComponentAction, EventRowPath } from './types';
import type { ActionCatalog, EventActionOption } from './catalog';

export interface DraftData {
  branches?: ActionBranch[];
  actions?: ComponentAction[];
  componentId: string;
  targetRows?: EventRowPath;
  values: Record<string, ValueDraft>;
  rows: (ValueDraft & { name: string })[];
  expression: string;
  outputVar: string;
  stopPropagation: string;
  preventDefault: string;
  ignoreError?: boolean;
}

/** 草稿与事件动作双向转换。编辑和提交都读取同一份动作描述，无需为新增动作编写分支。 */
export class ActionDraft {
  /** 数字 0、布尔 false 和 null 均使用 JSON 回显，文本 "0" 保持字符串类型。 */
  static value = valueDraft;

  /** 仅当参数尚未提供时应用目录默认值，避免覆盖已有的空字符串、零或关闭状态。 */
  static open(option: EventActionOption, initial?: ComponentAction): DraftData {
    const args = initial?.args ?? {};
    const values: DraftData['values'] = {};
    const fields = fieldsFor(option);
    for (const field of fields)
      values[field.name] = openField(field, args[field.name]);
    // 同时存在固定参数和附加行时，将行收在 params 内，兼容已有链接和服务动作。
    const params = fields.length ? args.params : args;
    return {
      branches:
        option.flow === 'condition' || option.flow === 'parallel'
          ? cloneDeep(initial?.branches ?? [{ actions: [] }, { actions: [] }])
          : undefined,
      actions:
        option.flow === 'loop' ? cloneDeep(initial?.actions ?? []) : undefined,
      componentId: initial?.componentId ?? '',
      targetRows: initial?.targetRows?.slice(),
      values,
      rows:
        option.params &&
        params &&
        typeof params === 'object' &&
        !Array.isArray(params)
          ? Object.entries(params).map(([name, value]) => ({
              name,
              ...this.value(value),
            }))
          : [],
      expression: String(initial?.expression ?? ''),
      outputVar: initial?.outputVar ?? '',
      stopPropagation: String(initial?.stopPropagation ?? ''),
      preventDefault: String(initial?.preventDefault ?? ''),
      ignoreError: initial?.ignoreError,
    };
  }

  /** 逐个校验固定输入和可增删的参数行，保留现有配置里未在固定表单中展示的扩展属性。 */
  private static argumentsFor(
    draft: DraftData,
    option: EventActionOption,
    initial?: ComponentAction,
  ) {
    const fields = fieldsFor(option);
    const args = readFields(
      draft.values,
      option.params && !fields.length ? {} : (initial?.args ?? {}),
      'args',
    );
    if (option.params) {
      // 每次重新构建参数，确保已删除的行不会从原动作中合并回来。
      const params: Record<string, unknown> = fields.length ? {} : args;
      for (const row of draft.rows) {
        const name = row.name.trim();
        if (!EventConfigValidator.isValidName(name))
          throw Error('请填写有效参数名');
        if (Object.prototype.hasOwnProperty.call(params, name))
          throw Error('参数名重复：' + name);
        params[name] = readValue(
          row,
          (fields.length ? 'args.params.' : 'args.') + name,
        );
      }
      if (fields.length) {
        if (draft.rows.length) args.params = params;
        else if (
          initial?.args?.params &&
          typeof initial.args.params === 'object' &&
          !Array.isArray(initial.args.params) &&
          Object.keys(initial.args.params).length
        )
          delete args.params;
      }
    }
    return args;
  }

  /** 只提交动作配置。切换类型时舍弃原动作私有配置，避免把旧目标传给新动作。 */
  static submit(
    draft: DraftData,
    option: EventActionOption,
    catalog: ActionCatalog,
    previous?: ComponentAction,
    context: FlowContext & { rootActions?: ComponentAction[] } = {},
  ): ComponentAction {
    const current = catalog.actions.get(option.type);
    if (!current) throw Error('actionType 动作已失效：' + option.type);
    option = current;
    const initial = previous?.actionType === option.type ? previous : undefined;
    const action: ComponentAction = { ...initial, actionType: option.type };
    if (option.flow === 'loop') action.actions = cloneDeep(draft.actions);
    if (option.flow === 'condition' || option.flow === 'parallel')
      action.branches = cloneDeep(draft.branches);
    if (option.target) {
      const id = draft.componentId.trim();
      const error = catalog.targetError(option, id, draft.targetRows);
      if (error) throw Error(error);
      action.componentId = id;
      if (draft.targetRows) action.targetRows = draft.targetRows.slice();
      else delete action.targetRows;
    } else {
      delete action.componentId;
      delete action.targetRows;
    }

    const args = this.argumentsFor(draft, option, initial);
    if (
      Object.keys(args).length ||
      (initial?.args && !Object.keys(initial.args).length)
    )
      action.args = args;
    else delete action.args;

    // 输出名可直接用于 event.data.<name>。明确区分未配置条件和恒假条件。
    const output = draft.outputVar.trim();
    if (output) action.outputVar = output;
    else delete action.outputVar;
    for (const key of [
      'expression',
      'stopPropagation',
      'preventDefault',
    ] as const) {
      const source = draft[key].trim();
      if (!source) {
        if (draft[key] !== initial?.[key]) delete action[key];
      } else {
        // 仅检查条件语法。布尔字面量按布尔值保存，其他公式保留源码。
        if (initial?.[key] === undefined || String(initial[key]) !== draft[key])
          action[key] =
            source === 'true' || source === 'false'
              ? source === 'true'
              : draft[key];
      }
    }
    if (draft.ignoreError === undefined) delete action.ignoreError;
    else action.ignoreError = draft.ignoreError;
    // 最外层一次检查完整队列，子弹窗先检查自己的子树，保留准确的分支路径。
    if (context.rootActions) {
      const next = context.rootActions.slice();
      next[context.previous?.length ?? 0] = action;
      validateSequence(next, catalog, { original: context.rootActions });
    } else
      validateSequence([action], catalog, {
        original: initial ? [initial] : [],
        ...context,
      });
    return action;
  }
}
