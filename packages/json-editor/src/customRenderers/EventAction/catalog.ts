/*
 * 定义事件、目标组件、动作和参数的描述结构，为每个字段组装可用动作目录。
 * 合并内置、已注册的通用动作及当前实例的组件特性动作，统一校验、搜索和筛选目标。
 */

import { observable, runInAction } from 'mobx';
import cloneDeep from 'lodash/cloneDeep';
import { TypeDataList } from '@wibetter/json-utils';
import {
  commonComponentActionTypes,
  defaultEventActions,
} from './defaultActions';
import {
  fieldsFor,
  properties,
  asField,
  type ActionParameterSchema,
} from './parameters';
import { EventConfigValidator } from './validation';
import type { FormulaOptions } from '../../formula';
import type { EventRowPath } from './types';
import type { FormulaVariable } from '$renderers/InputFormula/variables';

/** 每种业务组件声明自己的事件及事件参数。变量使用可直接插入公式的完整路径。 */
export interface EventOption {
  eventName: string;
  eventLabel: string;
  description?: string;
  variables?: FormulaVariable[];
}

/** 严格模式下必须显式声明 actions。重复组件列出可选的完整行键路径。 */
export interface EventComponent {
  id: string;
  label: string;
  actions?: string[];
  targetRows?: EventRowPath[];
}

/** 动作的专属参数。text 接收文本模板，value 可切换 JSON，boolean 用开关输入。 */
export interface EventActionField extends Omit<
  ActionParameterSchema,
  'type' | 'title' | 'isRequired'
> {
  name: string;
  label: string;
  type?:
    | 'text'
    | 'value'
    | 'boolean'
    | 'select'
    | 'object'
    | 'array'
    | 'json'
    | 'number';
  required?: boolean;
}

/** 可序列化的动作描述。type 对应保存到动作配置的 actionType。 */
export interface EventActionOption {
  type: string;
  label: string;
  group?: string;
  description?: string;
  target?: boolean;
  /** 声明可编排的区域，宿主可使用自己的动作名。 */
  flow?: 'condition' | 'loop' | 'parallel' | 'break' | 'continue';
  fields?: EventActionField[];
  schemaData?: ActionParameterSchema;
  params?: boolean;
  paramsLabel?: string;
}

/** 事件面板读取的 JSONEditor 实例选项。候选目录与保存到 jsonData 的事件规则彼此独立。 */
export interface EventPanelOptions {
  /** 当前实例共享的编译器、函数、模板校验和试算上下文。 */
  formula?: FormulaOptions;
  /** 当前组件可添加的事件，显式空数组禁用新增事件。 */
  events?: EventOption[];
  /** 所有事件共享的上下文变量，使用完整表达式路径。 */
  variables?: FormulaVariable[];
  /** 画布中的目标组件，省略时允许直接填写组件 ID。 */
  components?: EventComponent[];
  /** 当前实例的组件特性动作。 */
  cmpActions?: EventActionOption[];
  /** 仅允许本实例 cmpActions 中的动作和组件显式授权的目标。 */
  strictActions?: boolean;
  /** 当前事件所在的重复行。省略时，重复目标必须指定完整行键路径。 */
  currentRows?: EventRowPath;
  /** 设为 false 时移除内置及全局注册的动作。 */
  includeDefaultActions?: boolean;
}

function checkPath(path: EventRowPath) {
  if (
    !Array.isArray(path) ||
    !path.length ||
    path.some((key) =>
      typeof key === 'string' ? !key.trim() : !Number.isFinite(key),
    )
  )
    throw Error('行键路径须为非空的字符串或数字数组');
}

/** 每个事件字段独立组装一份动作目录，不修改默认数据、共享配置或组件能力列表。 */
export class ActionCatalog {
  // 默认开关只影响列表展示。显式选回内置动作时仍可按类型复用目标、参数和校验规则。
  private static readonly templates = new Map(
    defaultEventActions.map((option) => [option.type, option]),
  );
  // 只观察目录增删。注册时复制描述，避免调用方后续修改参数对象影响所有实例。
  private static readonly registered = observable.map<
    string,
    EventActionOption
  >(undefined, { deep: false });
  readonly formula?: FormulaOptions;
  readonly events: EventOption[];
  readonly variables: FormulaVariable[];
  readonly components: EventComponent[];
  private readonly includesRegistered: boolean;
  readonly strict: boolean;
  readonly currentRows?: EventRowPath;
  readonly manualTarget: boolean;
  readonly actions = new Map<string, EventActionOption>();

  /**
   * 注册对当前入口的所有编辑器生效的通用动作。先校验再发布，拒绝覆盖内置或已注册的类型。
   * 返回的清理函数只撤销本次注册，重复调用不会移除后来注册的同名动作。
   */
  static register(action: EventActionOption): () => void {
    const option = cloneDeep(action);
    ActionCatalog.checkAction(option);
    const { type } = option;
    if (ActionCatalog.templates.has(type) || ActionCatalog.registered.has(type))
      throw Error('动作已注册：' + type);
    option.group = option.group || '自定义动作';
    runInAction(() => ActionCatalog.registered.set(type, option));
    return () =>
      runInAction(() => {
        if (ActionCatalog.registered.get(type) === option)
          ActionCatalog.registered.delete(type);
      });
  }

  /** 按内置、通用扩展、当前实例的顺序构建目录。 */
  constructor(options: EventPanelOptions = {}) {
    const { events = TypeDataList['event-action'].events, variables = [] } =
      options;
    this.formula = options.formula;
    this.events = events;
    this.variables = variables;
    this.components = options.components ?? [];
    if (!Array.isArray(events) || !Array.isArray(this.components))
      throw Error('可用事件和目标组件须为数组');
    if (!Array.isArray(variables)) throw Error('上下文变量须为数组');
    const names = new Set<string>();
    for (const item of events) {
      if (
        !EventConfigValidator.isValidName(item?.eventName) ||
        typeof item.eventLabel !== 'string' ||
        !item.eventLabel.trim()
      )
        throw Error('事件须包含 eventName 和 eventLabel');
      if (names.has(item.eventName))
        throw Error('重复事件名：' + item.eventName);
      names.add(item.eventName);
    }
    const { includeDefaultActions: useDefaults = true } = options;
    if (typeof useDefaults !== 'boolean') throw Error('使用默认动作须为布尔值');
    this.strict = options.strictActions ?? false;
    if (typeof this.strict !== 'boolean')
      throw Error('strictActions 须为布尔值');
    this.manualTarget = !this.strict && options.components === undefined;
    this.currentRows = options.currentRows;
    if (this.currentRows !== undefined) checkPath(this.currentRows);
    this.includesRegistered = useDefaults && !this.strict;
    if (this.includesRegistered) {
      this.addActions(defaultEventActions);
      this.addActions(Array.from(ActionCatalog.registered.values()));
    }
    this.addActions(options.cmpActions);
    this.checkComponents();
  }

  /** 同一份清单中重复的名称通常是配置错误。跨层同名定义按属性覆盖，fields 数组整体替换。 */
  private addActions(items: EventActionOption[] = []) {
    if (!Array.isArray(items)) throw Error('可用动作须为数组');
    const seen = new Set<string>();
    for (const item of items) {
      // 仅修改同名动作的标题时，仍保留原有参数、目标要求和校验规则。
      const base =
        this.actions.get(item?.type) ?? ActionCatalog.templates.get(item?.type);
      const option = { ...base, ...item };
      if (item?.fields !== undefined && item.schemaData === undefined)
        delete option.schemaData;
      if (item?.schemaData !== undefined && item.fields === undefined)
        delete option.fields;
      ActionCatalog.checkAction(option);
      if (seen.has(option.type)) throw Error('重复动作名：' + option.type);
      seen.add(option.type);
      this.actions.set(option.type, option);
    }
  }

  /** 注册入口与实例目录复用校验，保证错误的注册不会污染其他编辑器。 */
  private static checkAction(option: EventActionOption) {
    if (
      !EventConfigValidator.isValidName(option?.type) ||
      typeof option.label !== 'string' ||
      !option.label.trim()
    )
      throw Error('动作须包含 type 和 label');
    if (
      [option.group, option.description, option.paramsLabel].some(
        (value) => value !== undefined && typeof value !== 'string',
      ) ||
      [option.target, option.params].some(
        (value) => value !== undefined && typeof value !== 'boolean',
      )
    )
      throw Error('动作描述或开关格式错误：' + option.type);
    if (
      option.flow !== undefined &&
      !['condition', 'loop', 'parallel', 'break', 'continue'].includes(
        option.flow,
      )
    )
      throw Error('无效的动作区域：' + option.type);
    ActionCatalog.checkFields(option);
  }

  /** 固定参数直接映射到 args。启用附加行时保留 params 键，防止保存时覆盖同名参数。 */
  private static checkFields(option: EventActionOption) {
    if (option.fields !== undefined && option.schemaData !== undefined)
      throw Error('fields 和 schemaData 只能配置一种');
    if (
      option.schemaData &&
      (option.schemaData.type !== 'object' ||
        !option.schemaData.properties ||
        Array.isArray(option.schemaData.properties))
    )
      throw Error('参数 schemaData 须为对象模型');
    const fields = fieldsFor(option);
    if (!Array.isArray(fields))
      throw Error('动作 fields 须为数组：' + option.type);
    const names = new Set<string>();
    for (const field of fields) {
      if (
        !EventConfigValidator.isValidName(field?.name) ||
        typeof field.label !== 'string' ||
        !field.label.trim()
      )
        throw Error('动作参数须包含 name 和 label：' + option.type);
      if (names.has(field.name) || (option.params && field.name === 'params'))
        throw Error('动作参数名冲突：' + field.name);
      names.add(field.name);
      const { type = 'text', required, rows, placeholder } = field;
      if (
        ![
          'text',
          'value',
          'boolean',
          'select',
          'object',
          'array',
          'number',
          'json',
        ].includes(type) ||
        (field.onShow !== undefined && typeof field.onShow !== 'string') ||
        (type === 'select' &&
          (!Array.isArray(field.options) ||
            field.options.some(
              (item) =>
                typeof item?.label !== 'string' || item.value === undefined,
            ))) ||
        (type === 'array' && !field.items) ||
        (type === 'object' &&
          (!field.properties || Array.isArray(field.properties))) ||
        (required !== undefined && typeof required !== 'boolean') ||
        (placeholder !== undefined && typeof placeholder !== 'string') ||
        (rows !== undefined &&
          (!Number.isInteger(rows) || rows < 1 || rows > 6)) ||
        (type === 'boolean' &&
          field.default !== undefined &&
          typeof field.default !== 'boolean')
      )
        throw Error('动作参数配置无效：' + field.name);
      if (type === 'object' || type === 'array')
        ActionCatalog.checkFields({
          type: option.type,
          label: field.label,
          fields:
            type === 'object'
              ? properties(field)
              : [asField('项', field.items!)],
        });
    }
  }

  /** 组件的 actions 只声明可用能力，动作定义由目录提供。 */
  private checkComponents() {
    const ids = new Set<string>();
    for (const component of this.components) {
      if (
        !EventConfigValidator.isValidName(component?.id) ||
        typeof component.label !== 'string' ||
        !component.label.trim()
      )
        throw Error('目标组件须包含 id 和 label');
      if (ids.has(component.id)) throw Error('重复组件 ID：' + component.id);
      ids.add(component.id);
      if (component.targetRows !== undefined) {
        if (!Array.isArray(component.targetRows))
          throw Error('targetRows 须为行键路径数组');
        const paths = new Set<string>();
        for (const path of component.targetRows) {
          checkPath(path);
          const key = JSON.stringify(path);
          if (paths.has(key)) throw Error('重复目标行：' + component.id);
          paths.add(key);
        }
      }
      if (component.actions === undefined) continue;
      if (!Array.isArray(component.actions))
        throw Error('组件 actions 须为动作名数组');
      for (const type of component.actions) {
        if (!EventConfigValidator.isValidName(type))
          throw Error('组件的动作名无效');
        const option = this.actions.get(type);
        if (option && !option.target)
          throw Error('组件动作与公共动作重名：' + type);
      }
    }
  }

  /** 选择器和提交校验共用同一规则，确保面板列出的目标也能通过保存校验。 */
  supports(component: EventComponent, option: EventActionOption) {
    if (
      !this.actions.get(option.type)?.target ||
      component.targetRows?.length === 0
    )
      return false;
    if (this.strict) return component.actions?.includes(option.type) === true;
    // 默认模式下通用动作沿用原有规则。
    // 通过公共接口注册的通用目标动作也无需逐个加入组件白名单。
    if (
      commonComponentActionTypes.has(option.type) ||
      (this.includesRegistered && ActionCatalog.registered.has(option.type))
    )
      return true;
    return component.actions?.includes(option.type) ?? true;
  }

  /** 缺省路径表示跟随当前行，绝不回退到候选列表的第一行。 */
  targetError(option: EventActionOption, id?: string, rows?: EventRowPath) {
    if (!option.target) return;
    if (!id) return 'componentId 请先选择或填写目标组件';
    const target = this.components.find((item) => item.id === id);
    if (target?.targetRows?.length === 0) return 'targetRows 目标行已失效';
    if (!this.manualTarget && (!target || !this.supports(target, option)))
      return 'componentId 目标组件不存在或不支持当前动作：' + id;
    if (target?.targetRows !== undefined) {
      const path = rows ?? this.currentRows;
      if (!path) return 'targetRows 请选择目标行';
      if (
        !target.targetRows.some(
          (item) => JSON.stringify(item) === JSON.stringify(path),
        )
      )
        return 'targetRows 目标行已失效：' + JSON.stringify(path);
    } else if (rows !== undefined) return 'targetRows 目标行已失效';
    return;
  }

  /** 搜索按中文名称、分组或类型标识匹配，分组和动作都保留配置中的先后顺序。 */
  groups(search: string) {
    const groups = new Map<string, EventActionOption[]>();
    const term = search.trim().toLowerCase();
    for (const option of this.actions.values()) {
      const group = option.group || '组件特性动作';
      if (
        ![group, option.label, option.type]
          .join(' ')
          .toLowerCase()
          .includes(term)
      )
        continue;
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group)!.push(option);
    }
    return groups;
  }
}
