import * as React$1 from 'react';

interface JSONSchema {
  type: string;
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
  [key: string]: any;
}
interface SchemaStore {
  pageScreen?: string;
  [key: string]: any;
}
interface JSONStore {
  /**
   * 按字段路径读取当前 Store 的原值，供内置控件建立 MobX 订阅。缺少此方法的 Store 可通过快照接口兼容。
   */
  readField?: (keyRoute: string) => any;
  getJSONDataByKeyRoute: (keyRoute: string) => any;
  updateFormValueData: (keyRoute: string, value: any) => void;
  keyRoute: string;
  jsonKey: string;
  nodeKey: string;
  onChange: (value: any) => void;
  JSONEditorObj: any;
  initJSONData: (jsonData: any) => void;
  initOnChange: (onChange: any) => void;
  options: Record<string, any>;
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
  onChange?: (value: any) => void;
  [key: string]: any;
}
interface RootJSONStore {
  JSONSchemaStore?: any;
  JSONEditorStore?: {
    jsonData?: any;
    initJsonData?: Record<string, any>;
    JSONEditorObj?: any;
  };
}
interface StoreState {
  rootJSONStore: RootJSONStore;
}
type PageScreenType = 'wideScreen' | 'mobileScreen';
declare class JSONSchemaStore {
  state: StoreState;
  constructor(rootJSONStore: RootJSONStore);
  /**
   * 宽屏（wideScreen） or 小屏（mobileScreen）
   */
  pageScreen: PageScreenType;
  /**
   * jsonSchema: JSONSchema数据对象
   */
  jsonSchema: JSONSchema;
  /**
   * 设置当前屏幕模式：大屏 or 小屏
   */
  setPageScreen(pageScreen: PageScreenType | boolean | any): void;
  /** 根据索引路径获取对应的json数据[非联动式数据获取]  */
  initJSONSchemaData(jsonSchemaData?: JSONSchema | Record<string, any>): void;
  /**
   * 更新 Schema 并按新结构重新生成关联的 JSON 数据。
   * 显式传入第二个参数时使用新一轮受控数据作为合并依据，否则读取当前 Store。
   */
  JSONSchemaChange(
    jsonSchemaData?: JSONSchema | Record<string, any>,
    incomingData?: any,
  ): void;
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
interface RootJSONStore$1 {
  JSONSchemaStore?: {
    jsonSchema?: any;
    getSchemaByKeyRoute?: (keyRoute: string) => any;
  };
}
interface StoreState$1 {
  rootJSONStore: RootJSONStore$1;
}
declare class JSONEditorStore {
  state: StoreState$1;
  constructor(rootJSONStore: RootJSONStore$1);
  /**
   * rootJSONStore: store根数据对象
   */
  rootJSONStore: RootJSONStore$1;
  /**
   * editorKey: 当前 JSONEditor 实例的缓存命名空间标识
   * 默认值为 'json-editor'，设置后为 'json-editor-${key}'
   */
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
   * initJsonData: jsonData的初始数据对象
   * 备注：用于记录schema结构变动前的数据内容
   */
  initJsonData: Record<string, any>;
  /**
   * 存放当前配置类对象数据
   */
  options: Record<string, any>;
  /**
   * onChange: jsonData数据变动触发的onChange
   */
  onChange: (data: any) => void;
  /**
   * 初始化 editorKey
   * 未传 key 时使用默认值 'json-editor'，传入 key 时使用 'json-editor-${key}'
   */
  initEditorKey(key?: string): void;
  /**
   * 更新lastUpdateTime
   */
  updateLastTime(currentTimestamp?: number): void;
  /**
   * triggerChangeAction: 用于主动触发更新事件
   */
  triggerChangeAction(): void;
  /** 初始化jsonData  */
  initJSONData(jsonData: any): void;
  /** 初始化jsonData  */
  initOnChange(newOnChangeFunc: ((data: any) => void) | null | undefined): void;
  setOptions(optionsData: Record<string, any> | null | undefined): void;
  get JSONEditorObj(): any;
  /** 触发onChange  */
  jsonDataChange(): void;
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
  /** 根据key索引路径获取对应的json数据[非联动式数据获取]
   * 备注：从initJsonData获取数据
   * */
  getInitJsonDataByKeyRoute(keyRoute: string, jsonDataParam?: any): any;
  /** 根据key路径更新对应的json数据
   * 备注：从jsonData中获取数据，需要先获取父级对象（以便产生数据联动），
   * 再根据最近的key值对当前数据进行编辑
   * */
  updateFormValueData(
    keyRoute: string,
    newVal: any,
    ignoreChange?: boolean,
  ): void;
  /**
   * 根据key索引路径值(keyRoute)和数组值所在位置(arrayIndex)删除对应的数组元素
   * */
  deleteArrayIndex(keyRoute: string, arrayIndex: number): void;
  /**
   * 根据key索引路径值(keyRoute)在数组中新增数据项
   * */
  addArrayItem(keyRoute: string, curArrIndex?: number): void;
  /**
   * 移动指定数据项顺序
   * keyRoute：根据key索引路径值(keyRoute)查找当前数组元素
   * curArrIndex：当前需要移动位置的数组项位置
   * sortAction：
   * */
  sortArrayItem(
    keyRoute: string,
    curArrIndex: number,
    sortAction?: string,
  ): void;
}
declare class RootJSONStore$2 {
  JSONSchemaStore: JSONSchemaStore;
  JSONEditorStore: JSONEditorStore;
  constructor();
}
export type EditorTheme =
  | string
  | {
      brandColor?: string;
      primaryButtonColor?: string;
    };
export interface WidgetConfig {
  type?: string;
  component?: React$1.ComponentType<any>;
  [key: string]: any;
}
export declare function Renderer(
  widgetConfig: WidgetConfig,
): (
  component: React$1.ComponentType<any>,
) => React$1.ComponentType<any> | undefined;
export declare function registerRenderer(
  widgetConfig: WidgetConfig,
): WidgetConfig | undefined;
export declare function unRegisterRenderer(
  widgetConfig: WidgetConfig | string,
): void;
export declare function loadRenderer(
  widgetSchema: any,
  path: string,
): React$1.ReactElement;
export declare function AddJSONCustomRenderer(
  componentType: string,
  rendererComponent: any,
): string | undefined;
export declare function getJSONCustomRenderer(componentType: string): any;
export function withStore<P extends object = {}>(
  rendererComponent: React$1.ComponentType<P>,
): React$1.ComponentType<
  P & {
    schemaStore?: SchemaStore;
    jsonStore?: JSONStore;
  }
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
/** 单条动作配置。args 保留用户输入的参数值和公式模板。 */
export interface ComponentAction {
  actionType: string;
  componentId?: string;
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
/** 更新全局品牌色。空值和非法颜色保留上次设置。 */
export declare function setBrandColor(value: string): void;
/** 独立设置全局主按钮色，传入 null 恢复跟随品牌色。 */
export declare function setPrimaryButtonColor(value: string | null): void;
/**
 * 字段联动通过这个入口沿用容错约定。空公式返回 false，编译或求值出错时返回空字符串。
 * 编辑器直接调用 compileExpression，以便取得具体错误并展示给正在编辑公式的用户。
 */
export declare function evalExpression(expression: string, data: any): any;
export interface JSONEditorProps {
  /** 兼容旧版顶层展示配置。 */
  wideScreen?: boolean;
  viewStyle?: string;
  jsonView?: boolean;
  jsonViewReadOnly?: boolean;
  options?: {
    /** 实例品牌色，或分别指定品牌色和主按钮色。 */
    theme?: EditorTheme;
    viewStyle?: string;
    wideScreen?: any;
    jsonView?: any;
    jsonViewReadOnly?: boolean;
    /** 同一实例内公式字段可共享的变量目录。字段自身的 variables 优先。 */
    formulaVariables?: FormulaVariable[];
    /** 业务画布中的目标组件。事件字段可用自己的 components 目录限定范围。 */
    eventComponents?: EventComponent[];
    /** 整个画布共享的动作定义，字段 actions 可追加动作或覆盖同名定义。 */
    eventActions?: EventActionOption[];
    [key: string]: any;
  };
  onChange?: (data: any) => void;
  schemaData?: any;
  jsonData?: any;
  element?: any;
  /** 实例唯一标识，用于隔离多个 JSONEditor 实例的前端缓存。
   *  未设置时 editorKey 默认为 'json-editor'，
   *  设置后 editorKey 为 'json-editor-${editorKey}'。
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
  render(): '' | React$1.JSX.Element;
}

export { JSONEditor as default };

export {};
