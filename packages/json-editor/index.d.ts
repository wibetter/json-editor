import * as React$1 from 'react';

interface JSONSchema {
  type: string;
  /** 从根对象开始的点分数据路径，留空时沿用字段原有的 key 路径。 */
  name?: string;
  title?: string;
  description?: string;
  properties: Record<string, any>;
  items?: any;
  default?: any;
  /** json 字段可限制根值类型，省略时接受所有合法 JSON 值。 */
  jsonKind?: 'object' | 'array';
  style?: Record<string, any>;
  titleStyle?: Record<string, any>;
  contentStyle?: Record<string, any>;
  readOnly?: boolean;
  showKey?: boolean;
  /** 对象以无边框的折叠分组展示，默认关闭。 */
  grouped?: boolean;
  [key: string]: any;
}
interface SchemaStore {
  pageScreen?: string;
  [key: string]: any;
}
interface JSONStore {
  /** 当前实例在 sessionStorage 中使用的键。 */
  editorKey?: string;
  /**
   * 按字段路径读取当前 Store 的原值，供内置控件建立 MobX 订阅。缺少此方法的 Store 可通过快照接口兼容。
   */
  readField?: (keyRoute: string) => any;
  /** 按键路径读取字段的当前数据快照。 */
  getJSONDataByKeyRoute: (keyRoute: string) => any;
  /** 把控件提交的值写入指定键路径。 */
  updateFormValueData: (keyRoute: string, value: any) => void;
  /** 将更新后的表单数据通知宿主。 */
  onChange: (value: any) => void;
  JSONEditorObj: any;
  /** 用传入的 JSON 数据初始化表单。 */
  initJSONData: (jsonData: any) => void;
  /** 设置接收表单变更的回调。 */
  initOnChange: (onChange: any) => void;
  options: Record<string, any>;
  /** 更新当前编辑器实例的配置。 */
  setOptions: (options: any) => void;
  [key: string]: any;
}
// 组件通用 Props
export interface BaseRendererProps {
  parentType?: string;
  jsonKey?: string;
  indexRoute?: string | number;
  keyRoute: string;
  nodeKey?: string;
  targetJsonSchema: JSONSchema;
  schemaStore: SchemaStore;
  jsonStore: JSONStore;
  /** 由外部接管当前字段的值变更。 */
  onChange?: (value: any) => void;
  [key: string]: any;
}
interface RootJSONStore {
  JSONSchemaStore?: any;
  JSONEditorStore?: {
    jsonData?: any;
  };
}
interface StoreState {
  rootJSONStore: RootJSONStore;
}
type PageScreenType = 'wideScreen' | 'mobileScreen';
declare class JSONSchemaStore {
  state: StoreState;
  /** 保存根 Store 引用并启用 MobX 对 Schema 和屏幕模式的观察。 */
  constructor(rootJSONStore: RootJSONStore);
  /**
   * 宽屏（wideScreen） or 小屏（mobileScreen）
   */
  pageScreen: PageScreenType;
  /**
   * jsonSchema: JSONSchema数据对象
   */
  jsonSchema: JSONSchema;
  /** 按实际数据路径查找字段约束。没有 name 时复用原 Schema。 */
  dataSchema: JSONSchema;
  /**
   * 设置当前屏幕模式：大屏 or 小屏
   */
  setPageScreen(pageScreen: PageScreenType | boolean | any): void;
  /** 空配置使用内置模板的副本，传入结构与当前值不同时才替换 Schema。 */
  initJSONSchemaData(jsonSchemaData?: JSONSchema | Record<string, any>): void;
  /**
   * 更新 Schema 并按新结构重新生成关联的 JSON 数据。
   * 显式传入第二个参数时使用新一轮受控数据作为合并依据，否则读取当前 Store。
   */
  JSONSchemaChange(
    jsonSchemaData?: JSONSchema | Record<string, any>,
    incomingData?: any,
  ): void;
  /** 导出当前 Schema 的普通数据快照，供调用方在观察范围外使用。 */
  get JSONSchemaObj(): JSONSchema;
  /** 获取当前jsonSchema的最新编辑时间的对应时间戳 */
  get lastUpdateTime(): number;
  /** 根据索引路径获取对应的key值路径 */
  indexRoute2keyRoute(indexRoute: string | number): string;
  /** 根据key值路径获取对应的index索引路径 */
  keyRoute2indexRoute(keyRoute: string): string | number;
  /** 根据索引路径获取对应的schema数据[非联动式数据获取]  */
  getSchemaByIndexRoute(indexRoute: string | number): JSONSchema | any;
  /** 根据key值路径获取对应的schema数据[非联动式数据获取]  */
  getSchemaByKeyRoute(keyRoute: string): JSONSchema | any;
}
/** 字符串直接指定实例品牌色，对象允许分别指定品牌色与主按钮色。 */
export type EditorTheme =
  | string
  | {
      brandColor?: string;
      primaryButtonColor?: string;
    };
type EditorMessage = Record<
  'success' | 'warning' | 'error',
  (content: string, duration?: number) => void
>;
interface RootJSONStore$1 {
  JSONSchemaStore?: {
    jsonSchema?: any;
    dataSchema?: any;
  };
}
interface StoreState$1 {
  rootJSONStore: RootJSONStore$1;
}
declare class JSONEditorStore {
  messageApi: EditorMessage;
  state: StoreState$1;
  /** 保存根 Store 引用，使数据初始化能读取当前 Schema，并启用 MobX 状态管理。 */
  constructor(rootJSONStore: RootJSONStore$1);
  /**
   * rootJSONStore: store根数据对象
   */
  rootJSONStore: RootJSONStore$1;
  /** 当前实例在 sessionStorage 中使用的键。 */
  editorKey: string;
  /**
   * triggerChange: 用于强制触发更新事件
   */
  triggerChange: boolean;
  /**
   * 记录当前JSONEditor的更新时间
   */
  lastUpdateTime: number;
  /**
   * jsonData: jsonData数据对象
   * 备注：没有多余数据的jsonData
   */
  jsonData: any;
  /**
   * 存放当前配置类对象数据
   */
  options: Record<string, any>;
  /**
   * onChange: jsonData数据变动触发的onChange
   */
  onChange: (data: any) => void;
  /** 直接使用宿主传入的键，未指定时为当前实例生成唯一键。 */
  initEditorKey(key?: string): void;
  /**
   * 更新lastUpdateTime
   */
  updateLastTime(currentTimestamp?: number): void;
  /**
   * triggerChangeAction: 用于主动触发更新事件
   */
  triggerChangeAction(): void;
  /** 外部数据变化时按 Schema 补齐字段并保留宿主附加的根属性。 */
  initJSONData(jsonData: any): void;
  /** 更新接收表单快照的回调，宿主移除回调时恢复为空函数。 */
  initOnChange(newOnChangeFunc: ((data: any) => void) | null | undefined): void;
  /** 替换当前实例的配置，未传选项时清除之前的设置。 */
  setOptions(optionsData: Record<string, any> | null | undefined): void;
  /** 将可观察的表单数据转换为普通数据快照，供源码视图和变更回调使用。 */
  get JSONEditorObj(): any;
  /** 缓存时间戳由 Store 维护，交给宿主的快照只包含业务数据。 */
  jsonDataChange(): void;
  /** 用提交的完整 JSON 替换根数据，再统一触发变更通知。 */
  jsonChange(newJsonData: any): void;
  /**
   * 按 keyRoute 读取 Store 中的原值，空路径读取根数据。
   * 供内置渲染器只读使用。返回对象可能是可观察数据，直接修改会影响 Store。
   */
  readField: (keyRoute: string) => any;
  /**
   * 先从指定 JSON 数据或当前 Store 定位 keyRoute，再复制命中的值。
   * 空路径创建整个根数据的快照。找不到字段时返回 undefined。普通对象和数组的快照可独立使用。
   */
  getJSONDataByKeyRoute: (keyRoute: string, jsonDataParam?: any) => any;
  /**
   * 按键路径写入新值，缺少父节点时逐级补齐对象，空路径直接替换根数据。
   * 恢复草稿时保留上次编辑的时间和顺序。ignoreChange 仅控制是否通知宿主。
   */
  updateFormValueData(
    keyRoute: string,
    newVal: any,
    ignoreChange?: boolean,
    source?: 'input' | 'cache',
  ): void;
  /**
   * 所有结构操作都在写入时复查路径权限。只读父对象会锁住整棵子树，
   * 单个只读子字段仍按原规则由其自身和源码视图保护。
   */
  private writableRows;
  /** 对齐数据、行 ID 和下标缓存后只发送一次快照，宿主不会看到排序中间态。 */
  private arrayChanged;
  /**
   * 普通新增、复制和撤销共用插入逻辑。撤销时恢复原行 ID 和嵌套引用，
   * 其余情况分配新 ID，即使两个基础值相等也能独立编辑。
   */
  private insertRow;
  /**
   * 删除只保存被移除的记录，不回滚其他字段。返回的一次性撤销函数绑定原数组实例，
   * 外部替换数据或将路径切换到只读后，即使旧按钮仍在也不能向新文档写入。
   */
  deleteArrayIndex(
    keyRoute: string,
    index: number,
  ): (() => number | undefined) | undefined;
  /** 省略下标时使用 items 创建新行，指定下标时复制对应行。 */
  addArrayItem(keyRoute: string, curArrIndex?: number): number | undefined;
  /**
   * 把 from 移到最终下标 to。只平移两者之间的元素，保留行对象、子数组和各自行标识。
   * 拖动与键盘移动共用此入口，越界、同位置或无权限均不触发 onChange。
   */
  moveArrayItem(keyRoute: string, from: number, to: number): boolean;
  /** 保留已有上下移接口、边界提示及默认向下行为，实际移位统一交给 moveArrayItem。 */
  sortArrayItem(
    keyRoute: string,
    curArrIndex: number,
    sortAction?: string,
  ): void;
}
declare class RootJSONStore$2 {
  JSONSchemaStore: JSONSchemaStore;
  JSONEditorStore: JSONEditorStore;
  /** 将同一根实例传给两个子 Store，便于 Schema 更新时读取并重建表单数据。 */
  constructor();
}
export interface WidgetConfig {
  type?: string;
  component?: React$1.ComponentType<any>;
  [key: string]: any;
}
/** 创建渲染器装饰器，将被装饰的组件与类型配置一起交给注册入口。 */
export declare function Renderer(
  widgetConfig: WidgetConfig,
): (
  component: React$1.ComponentType<any>,
) => React$1.ComponentType<any> | undefined;
/** 校验组件和类型名，拒绝重名注册。将注入 Store 的组件写入映射，返回规范化后的原配置。 */
export declare function registerRenderer(
  widgetConfig: WidgetConfig,
): WidgetConfig | undefined;
/** 接受类型名或描述对象，同步清理全局目录和当前编辑器的渲染器映射。 */
export declare function unRegisterRenderer(
  widgetConfig: WidgetConfig | string,
): void;
/** 生成包含字段路径和缺失类型的错误提示，根字段使用 $ 标识。 */
export declare function loadRenderer(
  widgetSchema: any,
  path: string,
): React$1.ReactElement;
/** 全局目录既可保存组件本身，也可保存包含 component 的描述对象。 */
export declare function getJSONCustomRenderer(
  type: string,
): React$1.ComponentType<any> | undefined;
/** 校验组件和重名情况后写入浏览器全局目录，成功时返回传入的类型名。 */
export declare function AddJSONCustomRenderer(
  componentType: string,
  rendererComponent: React$1.ComponentType<any> | WidgetConfig,
): string | undefined;
/** 将两个 Store 映射到渲染器属性，跳过对 memo 和 lazy 组件的重复观察包装。 */
export function withStore<P extends object = {}>(
  rendererComponent: React$1.ComponentType<P>,
): React$1.ForwardRefExoticComponent<
  React$1.PropsWithoutRef<
    P & {
      schemaStore?: SchemaStore;
      jsonStore?: JSONStore;
    }
  > &
    React$1.RefAttributes<unknown>
>;
/**
 * 变量目录采用 amis 的树形结构。value 填写可插入的完整表达式路径，例如 user.id。
 * 未配置 value 的节点用于分组。带 value 的对象节点可以直接插入，并通过 children 列出其成员。
 * tag 用于侧栏展示类型提示，例如「数字」，求值时以实际上下文中的值为准。
 */
export interface FormulaVariable {
  label: string;
  value?: string;
  tag?: string;
  children?: FormulaVariable[];
}
type Evaluate = (data: any) => any;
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
/**
 * 保存草稿时只需调用本方法校验语法。试算时再把当前数据传给返回的函数。
 * 限制单条公式长度与缓存条数，避免大量不同的输入一直占用内存。
 */
export declare function compileExpression(
  source: string,
  options?: FormulaOptions,
  mode?: FormulaMode,
): Evaluate;
/** 编译时只检查语法和作用域。试算纯占位符保留类型，混合文本按顺序拼接。 */
export declare function compileTemplate(
  text: string,
  options?: FormulaOptions,
  inspect?: (source: string) => void,
): Evaluate;
export declare function validateTemplateExpressions(
  text: string,
  options?: FormulaOptions,
  inspect?: (source: string) => void,
): void;
/** 计算一条公式。空公式返回 false，语法错误、字段缺失等失败情况返回空字符串。 */
export declare function evalExpression(
  expression: string,
  data: any,
  options?: FormulaOptions,
): any;
/** 动作参数复用表单的 object、properties、items 和 onShow 协议。 */
export interface ActionParameterSchema {
  type:
    | 'object'
    | 'array'
    | 'select'
    | 'input'
    | 'textarea'
    | 'number'
    | 'switch'
    | 'json'
    | 'value';
  title?: string;
  isRequired?: boolean;
  onShow?: string;
  options?: {
    label: string;
    value: unknown;
  }[];
  /** 对字符串枚举忽略大小写匹配，保留已存值原文。 */
  ignoreCase?: boolean;
  properties?: Record<string, ActionParameterSchema>;
  propertyOrder?: string[];
  items?: ActionParameterSchema;
  default?: unknown;
  placeholder?: string;
  /** 允许保存已有的地址简写。 */
  allowText?: boolean;
  rows?: number;
}
/** 从外层到内层的稳定行键，区分数字与同名字符串。 */
export type EventRowPath = (string | number)[];
/** 条件分支的表达式留空表示最后的兜底分支。并行分支只包含动作序列。 */
export interface ActionBranch {
  expression?: string | boolean;
  actions: ComponentAction[];
  [key: string]: unknown;
}
/** 单条动作配置。args 保留用户输入的参数值和公式模板。 */
export interface ComponentAction {
  [key: string]: unknown;
  actionType: string;
  actions?: ComponentAction[];
  branches?: ActionBranch[];
  componentId?: string;
  targetRows?: EventRowPath;
  args?: Record<string, unknown>;
  expression?: string | boolean;
  outputVar?: string;
  stopPropagation?: string | boolean;
  preventDefault?: string | boolean;
  ignoreError?: boolean;
}
/** 单个事件的配置，actions 数组顺序对应面板中的排列顺序。 */
export interface EventRule {
  actions: ComponentAction[];
  debounce?: {
    wait: number;
  };
  track?: {
    id: string;
    name: string;
  };
}
/** 以事件名为键的规则表，通常保存在「事件」分组下的 cmpEvent.onEvent 字段。 */
export type ComponentEvents = Record<string, EventRule>;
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
/**
 * 更新全局品牌色及其派生色阶，通知使用全局主题的编辑器刷新。
 * 已独立设置的按钮色和实例品牌色会继续生效。与白色的对比度低于 3 时
 * 只输出可读性提示，仍应用传入的有效颜色。
 *
 * @param value 品牌色，支持 #RGB、#RRGGBB、rgb() 和 rgba()。
 * 空字符串或非法颜色会保留现有主题，且不会触发主题变更事件。
 */
export declare function setBrandColor(value: string): void;
/**
 * 独立更新全局主按钮的背景色、交互状态和文字颜色。
 * 设置成功后，后续的全局品牌色切换会保留这组按钮颜色，直到显式清除覆盖。
 *
 * @param value 有效的颜色字面量，格式与 setBrandColor 一致。传入 null 会清空按钮
 * 样式表中的覆盖值，使按钮重新跟随当前品牌色。无效字符串会保留上次设置。
 */
export declare function setPrimaryButtonColor(value: string | null): void;
/** 清空指定 editorKey 下所有版本的缓存，同时取消该编辑器的延迟写入。 */
export declare function clearEditorCache(key: string): void;
/** 注册通用事件动作描述，返回撤销本次注册的函数。注册只扩展配置面板，不执行动作。 */
export declare const registerEventAction: (
  action: EventActionOption,
) => () => void;
export interface JSONEditorProps {
  options?: EventPanelOptions & {
    /** 实例品牌色，或分别指定品牌色和主按钮色。 */
    theme?: EditorTheme;
    /** 只对当前实例和弹层启用暗黑模式，默认关闭。 */
    darkMode?: boolean;
    /** 可选文档版本，用于隔离不同版本的会话草稿。 */
    documentVersion?: number;
    viewStyle?: string;
    /** 标签样式。仅在 viewStyle 为 tabs 时生效，默认使用线条。 */
    tabType?: 'line' | 'card' | 'editable-card' | 'floating' | (string & {});
    /** 分组标签栏的位置。 */
    tabPosition?:
      'top' | 'bottom' | 'left' | 'right' | 'center' | (string & {});
    wideScreen?: any;
    jsonView?: any;
    jsonViewReadOnly?: boolean;
    /** 同一实例内公式字段可共享的变量目录。字段自身的 variables 优先。 */
    formulaVariables?: FormulaVariable[];
    [key: string]: any;
  };
  /** 接收表单或源码视图提交的完整 JSON 数据。 */
  onChange?: (data: any) => void;
  schemaData?: any;
  jsonData?: any;
  /** 外部 DOM 容器，随宿主组件一同卸载。 */
  element?: Element | DocumentFragment | null;
  /** 直接作为 sessionStorage 的键，请选择与宿主其他数据不冲突的唯一标识。
   *  未设置时每个实例使用独立缓存，跨挂载恢复草稿需指定稳定的 editorKey。
   */
  editorKey?: string;
}
interface JSONEditorState {
  editorKey?: string;
  rootJSONStore: RootJSONStore$2;
}
/**
 * JSONEditor功能组件
 * @param props
 * @constructor
 */
declare class JSONEditor extends React$1.PureComponent<
  JSONEditorProps,
  JSONEditorState
> {
  /** 组件静态方法与同名导出共用一个注册表，便于直接通过 JSONEditor 扩展动作。 */
  static readonly registerEventAction: (
    action: EventActionOption,
  ) => () => void;
  private releaseRendererListener?;
  /** 挂载时接入共享的渲染器注册监听器，保留本实例的清理函数。 */
  componentDidMount(): void;
  /** 释放本实例对消息监听器的引用，最后一个编辑器卸载时停止监听。 */
  componentWillUnmount(): void;
  /** 记录初始文档标识，并为当前编辑器创建独立的根 Store。 */
  constructor(props: JSONEditorProps);
  /**
   * 根据 editorKey 判断是否切换文档。切换时创建独立的根 Store，避免沿用前一文档的数据和回调。
   * 返回 null 时由当前 Store 继续处理受控属性更新。
   */
  static getDerivedStateFromProps(
    props: JSONEditorProps,
    state: JSONEditorState,
  ): {
    editorKey: string | undefined;
    rootJSONStore: RootJSONStore$2;
  } | null;
  /** 按 editorKey 挂载数据和 Schema 上下文，传入外部容器时将编辑器渲染到该容器。 */
  render(): React$1.JSX.Element;
}

export { JSONEditor as default };

export {};
