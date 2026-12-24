/*
 * 在事件动作对象与弹窗草稿之间转换，保留尚未完成的输入。
 * 提交时校验目标、参数、输出变量和条件公式，按动作协议整理固定字段与动态参数行。
 */

import { compileExpression } from '../../formula';
import { EventConfigValidator } from './validation';
import type { ComponentAction, EventRowPath } from './types';
import type { ActionCatalog, EventActionOption } from './catalog';

/** 草稿保留未完成的输入内容。用户确认后再解析 JSON 和检查表达式。 */
export interface ValueDraft {
  source: string;
  json: boolean;
}

export interface DraftData {
  componentId: string;
  targetRows?: EventRowPath;
  values: Record<string, ValueDraft>;
  rows: (ValueDraft & { name: string })[];
  expression: string;
  outputVar: string;
  stopPropagation: string;
  preventDefault: string;
  ignoreError: boolean;
}

/** 草稿与事件动作双向转换。编辑和提交都读取同一份动作描述，无需为新增动作编写分支。 */
export class ActionDraft {
  /** 数字 0、布尔 false 和 null 均使用 JSON 回显，文本 "0" 保持字符串类型。 */
  static value(value: unknown = ''): ValueDraft {
    return typeof value === 'string'
      ? { source: value, json: false }
      : { source: JSON.stringify(value, null, 2), json: true };
  }

  /** 仅当参数尚未提供时应用目录默认值，避免覆盖已有的空字符串、零或关闭状态。 */
  static open(option: EventActionOption, initial?: ComponentAction): DraftData {
    const args = initial?.args ?? {};
    const values: DraftData['values'] = {};
    for (const field of option.fields ?? []) {
      const value = Object.prototype.hasOwnProperty.call(args, field.name)
        ? args[field.name]
        : field.default;
      values[field.name] = this.value(
        field.type === 'boolean' ? value === true : value,
      );
    }
    // 同时存在固定参数和附加行时，将行收在 params 内，兼容已有链接和服务动作。
    const params = option.fields?.length ? args.params : args;
    return {
      componentId: initial?.componentId ?? '',
      targetRows: initial?.targetRows?.slice(),
      values,
      rows:
        option.params && params && typeof params === 'object'
          ? Object.entries(params).map(([name, value]) => ({
              name,
              ...this.value(value),
            }))
          : [],
      expression: String(initial?.expression ?? ''),
      outputVar: initial?.outputVar ?? '',
      stopPropagation: String(initial?.stopPropagation ?? ''),
      preventDefault: String(initial?.preventDefault ?? ''),
      ignoreError: initial?.ignoreError ?? false,
    };
  }

  /** 按输入模式解析 JSON 或保留文本，检查嵌套参数及公式的语法。 */
  private static parse(draft: ValueDraft, label: string) {
    let value: unknown = draft.source;
    if (draft.json) {
      try {
        value = JSON.parse(draft.source);
      } catch {
        throw Error(label + ' 需要有效的 JSON');
      }
    }
    EventConfigValidator.validateArgument(value);
    return value;
  }

  /** 逐个校验固定输入和可增删的参数行，保留现有配置里未在固定表单中展示的扩展属性。 */
  private static argumentsFor(
    draft: DraftData,
    option: EventActionOption,
    initial?: ComponentAction,
  ) {
    const fields = option.fields ?? [];
    const args: Record<string, unknown> =
      option.params && !fields.length ? {} : { ...initial?.args };
    for (const field of fields) {
      const value = draft.values[field.name];
      if (!value.source.trim()) {
        if (field.required) throw Error('请填写' + field.label);
        delete args[field.name];
      } else args[field.name] = this.parse(value, field.label);
    }
    if (option.params) {
      // 每次重新构建参数，确保已删除的行不会从原动作中合并回来。
      const params: Record<string, unknown> = fields.length ? {} : args;
      for (const row of draft.rows) {
        const name = row.name.trim();
        if (!EventConfigValidator.isValidName(name))
          throw Error('请填写有效参数名');
        if (Object.prototype.hasOwnProperty.call(params, name))
          throw Error('参数名重复：' + name);
        params[name] = this.parse(row, name);
      }
      if (fields.length) {
        if (draft.rows.length) args.params = params;
        else delete args.params;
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
  ): ComponentAction {
    const current = catalog.actions.get(option.type);
    if (!current) throw Error('actionType 动作已失效：' + option.type);
    option = current;
    const initial = previous?.actionType === option.type ? previous : undefined;
    const action: ComponentAction = { ...initial, actionType: option.type };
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
    if (Object.keys(args).length) action.args = args;
    else delete action.args;

    // 输出名可直接用于 event.data.<name>。明确区分未配置条件和恒假条件。
    const output = draft.outputVar.trim();
    if (
      output &&
      (!EventConfigValidator.isValidName(output) ||
        !/^[$_\p{ID_Start}][$\p{ID_Continue}]*$/u.test(output))
    )
      throw Error('输出变量名须为可用标识符');
    if (output) action.outputVar = output;
    else delete action.outputVar;
    for (const key of [
      'expression',
      'stopPropagation',
      'preventDefault',
    ] as const) {
      const source = draft[key].trim();
      if (!source) delete action[key];
      else {
        // 仅检查条件语法。布尔字面量按布尔值保存，其他公式保留源码。
        compileExpression(source);
        action[key] =
          source === 'true' || source === 'false' ? source === 'true' : source;
      }
    }
    action.ignoreError = draft.ignoreError;
    return action;
  }
}
