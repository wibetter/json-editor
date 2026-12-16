/*
 * 定义事件、目标组件、动作和参数的描述结构，为每个字段组装可用动作目录。
 * 合并内置、已注册的通用动作及当前实例的组件特性动作，统一校验、搜索和筛选目标。
 */

import { observable, runInAction } from 'mobx';
import cloneDeep from 'lodash/cloneDeep';
import type { ComponentEvents } from './types';
import { TypeDataList } from '@wibetter/json-utils';
import {
  commonComponentActionTypes,
  defaultEventActions,
} from './defaultActions';
import { EventConfigValidator } from './validation';
import type { FormulaVariable } from '$renderers/InputFormula/variables';

/** 每种业务组件声明自己的事件及事件参数。变量使用可直接插入公式的完整路径。 */
export interface EventOption {
  eventName: string;
  eventLabel: string;
  description?: string;
  variables?: FormulaVariable[];
}

/** 所有组件均支持八个通用组件动作。actions 数组仅限定其他目标动作。 */
export interface EventComponent {
  id: string;
  label: string;
  actions?: string[];
}

/** 动作的专属参数。text 接收文本模板，value 可切换 JSON，boolean 用开关输入。 */
export interface EventActionField {
  name: string;
  label: string;
  type?: 'text' | 'value' | 'boolean';
  required?: boolean;
  default?: unknown;
  placeholder?: string;
  rows?: number;
}

/** 可序列化的动作描述。type 对应保存到动作配置的 actionType。 */
export interface EventActionOption {
  type: string;
  label: string;
  group?: string;
  description?: string;
  target?: boolean;
  fields?: EventActionField[];
  params?: boolean;
  paramsLabel?: string;
}

/** 事件面板读取的 JSONEditor 实例选项。候选目录与保存到 jsonData 的事件规则彼此独立。 */
export interface EventPanelOptions {
  /** 当前组件可添加的事件，显式空数组禁用新增事件。 */
  events?: EventOption[];
  /** 所有事件共享的上下文变量，使用完整表达式路径。 */
  variables?: FormulaVariable[];
  /** 画布中的目标组件，省略时允许直接填写组件 ID。 */
  components?: EventComponent[];
  /** 组件特性动作，提供时覆盖旧动作列表，包括显式传入的空数组。 */
  cmpActions?: EventActionOption[];
  /** 仅在事件字段没有数据时使用的初始事件表。 */
  default?: ComponentEvents;
  /** 只读时保留规则展示，禁止编辑事件和动作。 */
  readOnly?: boolean;
  /** 设为 false 时移除内置目录，保留已注册动作及组件特性动作。 */
  includeDefaultActions?: boolean;
  /** @deprecated 请使用 components。 */
  eventComponents?: EventComponent[];
  /** @deprecated 请使用 cmpActions。 */
  eventActions?: EventActionOption[];
  /** @deprecated 请使用 cmpActions。 */
  actions?: EventActionOption[];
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
  readonly events: EventOption[];
  readonly variables: FormulaVariable[];
  readonly components: EventComponent[];
  readonly actions = new Map<string, EventActionOption>();
  private readonly inferred = new Set<string>();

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

  /** 按内置、通用扩展、当前实例的顺序构建目录。旧选项仅在新选项缺省时回退。 */
  constructor(options: EventPanelOptions = {}) {
    const { events = TypeDataList['event-action'].events, variables = [] } =
      options;
    this.events = events;
    this.variables = variables;
    this.components = options.components ?? options.eventComponents ?? [];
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
    if (useDefaults) this.addActions(defaultEventActions);
    // 读取可观察目录，使已经打开的完整入口和按需入口都能响应各自的注册与注销。
    this.addActions(Array.from(ActionCatalog.registered.values()));
    this.addActions(
      options.cmpActions ?? options.eventActions ?? options.actions,
    );
    this.checkComponents(useDefaults);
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
    ActionCatalog.checkFields(option);
  }

  /** 固定参数直接映射到 args。启用附加行时保留 params 键，防止保存时覆盖同名参数。 */
  private static checkFields(option: EventActionOption) {
    const { fields = [] } = option;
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
        !['text', 'value', 'boolean'].includes(type) ||
        (required !== undefined && typeof required !== 'boolean') ||
        (placeholder !== undefined && typeof placeholder !== 'string') ||
        (rows !== undefined &&
          (!Number.isInteger(rows) || rows < 1 || rows > 6)) ||
        (type === 'boolean' &&
          field.default !== undefined &&
          typeof field.default !== 'boolean')
      )
        throw Error('动作参数配置无效：' + field.name);
    }
  }

  /** 兼容只在组件 actions 中声明方法名的旧配置。仅在默认模式下自动补充这些专有动作。 */
  private checkComponents(infer: boolean) {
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
      if (component.actions === undefined) continue;
      if (!Array.isArray(component.actions))
        throw Error('组件 actions 须为动作名数组');
      for (const type of component.actions) {
        if (!EventConfigValidator.isValidName(type))
          throw Error('组件的动作名无效');
        const option = this.actions.get(type);
        if (option && !option.target)
          throw Error('组件动作与公共动作重名：' + type);
        if (!option && infer) {
          this.inferred.add(type);
          this.actions.set(type, {
            type,
            label: type,
            group: '组件特性动作',
            target: true,
            params: true,
            description: '调用目标组件提供的特性动作。',
          });
        }
      }
    }
  }

  /** 选择器和提交校验共用同一规则，确保面板列出的目标也能通过保存校验。 */
  supports(component: EventComponent, option: EventActionOption) {
    // 通用动作只受动作目录开关控制，组件即使只声明了扩展动作或传入空数组也可选。
    // 通过公共接口注册的通用目标动作也无需逐个加入组件白名单。
    if (
      commonComponentActionTypes.has(option.type) ||
      ActionCatalog.registered.has(option.type)
    )
      return true;
    // 其他动作沿用组件声明。省略清单时，仍需排除仅从其他组件推导出的专有动作。
    return component.actions
      ? component.actions.includes(option.type)
      : !this.inferred.has(option.type);
  }

  /** 搜索按中文名称、分组或类型标识匹配，分组和动作都保留配置中的先后顺序。 */
  groups(search: string) {
    const groups = new Map<string, EventActionOption[]>();
    const term = search.trim().toLowerCase();
    for (const option of this.actions.values()) {
      // 将旧目录中显式指定的历史组名映射为新名称，其他自定义分组原样保留。
      const group =
        !option.group || option.group === '业务动作'
          ? '组件特性动作'
          : option.group;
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
