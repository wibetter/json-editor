import * as React$1 from 'react';

interface JSONSchema {
  type: string;
  title?: string;
  description?: string;
  properties: Record<string, any>;
  items?: any;
  default?: any;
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
  /** 根据索引路径获取对应的json数据[非联动式数据获取]  */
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
  /** 内置控件只读访问，保留 MobX 对路径的跟踪。 */
  /**
   * 按路径读取 Store 中的原值。空路径返回根值，返回的对象可关联 Store，供只读访问。
   */
  readField: (keyRoute: string) => any;
  /** 根据key索引路径获取对应的json数据[非联动式数据获取]  */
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
 * 为 onShow、typeOn 和动态属性计算当前值。例如
 * max(price * quantity, 0) 和 enabled and score >= 60 ? 'input' : 'textarea'。
 * 缓存最多 256 个解析结果（含语法错误），数据始终在本次求值时读取。
 * 空公式沿用 false；语法错误、字段缺失及求值错误返回空字符串，便于渲染器回退。
 */
export declare function evalExpression(expression: string, data: any): any;
export interface JSONEditorProps {
  /** 兼容旧版顶层展示配置。 */
  wideScreen?: boolean;
  viewStyle?: string;
  jsonView?: boolean;
  jsonViewReadOnly?: boolean;
  options?: {
    viewStyle?: string;
    wideScreen?: any;
    jsonView?: any;
    jsonViewReadOnly?: boolean;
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
