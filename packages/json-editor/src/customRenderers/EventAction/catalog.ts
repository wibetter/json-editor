/*
 * 定义事件、目标组件、动作和参数的描述结构，为每个字段组装可用动作目录。
 * 合并内置、实例和字段定义，校验名称及参数结构，提供分组搜索和目标能力判断。
 */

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

interface CatalogConfig {
  events?: EventOption[];
  components?: EventComponent[];
  actions?: EventActionOption[];
  includeDefaultActions?: boolean;
}

interface CatalogDefaults {
  eventComponents?: EventComponent[];
  eventActions?: EventActionOption[];
}

/** 每个事件字段独立组装一份动作目录，不修改默认数据、共享配置或组件能力列表。 */
export class ActionCatalog {
  // 默认开关只影响列表展示。显式选回内置动作时仍可按类型复用目标、参数和校验规则。
  private static readonly templates = new Map(
    defaultEventActions.map((option) => [option.type, option]),
  );
  readonly events: EventOption[];
  readonly components: EventComponent[];
  readonly actions = new Map<string, EventActionOption>();
  private readonly inferred = new Set<string>();

  /** 目录按默认、实例、字段的顺序合并。关闭默认动作后只保留显式描述的可用动作。 */
  constructor(schema: CatalogConfig = {}, defaults: CatalogDefaults = {}) {
    const { events = TypeDataList['event-action'].events, components } = schema;
    this.events = events;
    this.components =
      components === undefined ||
      (Array.isArray(components) && !components.length)
        ? (defaults.eventComponents ?? [])
        : components;
    if (!Array.isArray(events) || !Array.isArray(this.components))
      throw Error('可用事件和目标组件须为数组');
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
    const { includeDefaultActions: useDefaults = true } = schema;
    if (typeof useDefaults !== 'boolean') throw Error('使用默认动作须为布尔值');
    if (useDefaults) this.addActions(defaultEventActions);
    this.addActions(defaults.eventActions);
    this.addActions(schema.actions);
    this.checkComponents(useDefaults);
  }

  /** 同一份清单中重复的名称通常是配置错误。跨层同名定义按属性覆盖，fields 数组整体替换。 */
  private addActions(items: EventActionOption[] = []) {
    if (!Array.isArray(items)) throw Error('可用动作须为数组');
    const seen = new Set<string>();
    for (const item of items) {
      if (
        !EventConfigValidator.isValidName(item?.type) ||
        typeof item.label !== 'string' ||
        !item.label.trim()
      )
        throw Error('动作须包含 type 和 label');
      if (seen.has(item.type)) throw Error('重复动作名：' + item.type);
      seen.add(item.type);
      // 优先继承本实例已有的同名定义，避免字段改标题时丢掉实例定制的参数表单。
      const base =
        this.actions.get(item.type) ?? ActionCatalog.templates.get(item.type);
      const option = { ...base, ...item };
      // 目录可由源码模式直接编辑，在渲染前检查会进入 React 节点和开关的属性。
      if (
        [option.group, option.description, option.paramsLabel].some(
          (value) => value !== undefined && typeof value !== 'string',
        ) ||
        [option.target, option.params].some(
          (value) => value !== undefined && typeof value !== 'boolean',
        )
      )
        throw Error('动作描述或开关格式错误：' + option.type);
      this.checkFields(option);
      this.actions.set(option.type, option);
    }
  }

  /** 固定参数直接映射到 args。启用附加行时保留 params 键，防止保存时覆盖同名参数。 */
  private checkFields(option: EventActionOption) {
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
            group: '组件专有',
            target: true,
            params: true,
            description: '调用目标组件提供的业务动作。',
          });
        }
      }
    }
  }

  /** 选择器和提交校验共用同一规则，确保面板列出的目标也能通过保存校验。 */
  supports(component: EventComponent, option: EventActionOption) {
    // 通用动作只受动作目录开关控制，组件即使只声明了扩展动作或传入空数组也可选。
    if (commonComponentActionTypes.has(option.type)) return true;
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
      const group = option.group || '业务动作';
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
