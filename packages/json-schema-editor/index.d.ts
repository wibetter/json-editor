import * as React$1 from 'react';

interface PropsSchema {
  type: 'object';
  title?: string;
  properties: Record<string, any>;
  propertyOrder: string[];
}
/**
 * 元素描述文件（SchemaDescriptor）
 * 每种元素类型都有一个对应的描述文件，定义该元素的所有元数据
 */
export interface SchemaDescriptor {
  /** 元素类型标识（唯一），与 JSONSchema 中的 type 字段对应 */
  type: string;
  /** 元素显示名称（在类型选择下拉中展示） */
  label: string;
  /** 是否是容器类型（支持插入子元素） */
  isContainer: boolean;
  /**
   * 新建该类型时的初始 schema 数据
   */
  defaultSchema: Record<string, any>;
  /** 特殊属性：元素是否固定（不可复制/拖拽/删除） */
  isFixed?: boolean;
  /** 特殊属性：是否只读（不可编辑） */
  readOnly?: boolean;
  /** 特殊属性：只渲染子元素，不渲染自身（用于一级 object） */
  isOnlyShowChild?: boolean;
  /** 特殊属性：key 字段是否不可编辑 */
  keyIsFixed?: boolean;
  /** 特殊属性：type 字段是否不可编辑 */
  typeIsFixed?: boolean;
  /** 特殊属性：title 字段是否不可编辑 */
  titleIsFixed?: boolean;
  /** 特殊属性：是否隐藏操作按钮（增删复制拖拽） */
  hideOperaBtn?: boolean;
  /** 特殊属性：是否显示高级设置按钮（默认 true） */
  showAdvanceBtn?: boolean;
  /** 特殊属性：是否包装在面板中，当前仅 Object 对象类型元素有此属性 */
  wrapWithPanel?: boolean;
  /**
   * 高级配置的 JSON Schema（propsSchema）
   * 由 JSONEditor 根据此 schema 渲染高级配置面板
   * properties 中的 key 对应当前元素 schema 中的属性名
   */
  propsSchema: PropsSchema;
  /** 自定义渲染函数（可选，不提供则降级使用 GeneralSchema 兜底渲染） */
  renderer?: (props: any) => React$1.ReactNode;
}
/** 字符串直接指定实例品牌色，对象允许分别指定品牌色与主按钮色。 */
export type EditorTheme =
  | string
  | {
      brandColor?: string;
      primaryButtonColor?: string;
    };
interface EditorAppearance {
  theme?: EditorTheme;
  /** 仅对当前编辑器及其弹层启用暗黑模式。 */
  darkMode?: boolean;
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
declare class SchemaRegistry {
  private static instance;
  private descriptors;
  /** 限制外部直接实例化，确保各模块共享同一张类型表。 */
  private constructor();
  /** 首次访问时创建注册表，此后返回同一实例。 */
  static getInstance(): SchemaRegistry;
  /** 规范化类型名后直接写入注册表，已有同名描述时替换其内容。 */
  register(descriptor: SchemaDescriptor): void;
  /** 卸载描述后可用同一类型名重新注册。 */
  unregister(type: string): boolean;
  /**
   * 批量注册元素描述
   */
  registerAll(descriptors: SchemaDescriptor[]): void;
  /**
   * 根据 type 获取描述
   */
  get(type: string): SchemaDescriptor | undefined;
  /**
   * 获取所有已注册的类型名称列表
   */
  getAllTypes(): string[];
  /**
   * 获取所有已注册的描述
   */
  getAll(): SchemaDescriptor[];
  /**
   * 判断指定类型是否已注册
   */
  has(type: string): boolean;
  /**
   * 获取指定类型的 defaultSchema
   */
  getDefaultSchema(type: string): Record<string, any> | undefined;
}
export declare const schemaRegistry: SchemaRegistry;
/** 注册扩展类型，重名时仅在调用方明确指定 force 后才覆盖原描述。 */
export declare const registerSchema: (
  descriptor: SchemaDescriptor,
  force?: boolean,
) => void;
/**
 * 构建完整的 propsSchema（合并类型专属字段与通用字段）
 */
export declare function buildPropsSchema(
  typeSpecificProperties?: Record<string, any>,
): {
  type: 'object';
  wrapWithPanel: boolean;
  properties: {
    name: {
      type: string;
      title: string;
      placeholder: string;
      description: string;
      isDataPath: boolean;
    };
    description: {
      type: string;
      title: string;
      description: string;
      placeholder: string;
    };
    showKey: {
      type: string;
      title: string;
      description: string;
    };
    onShow: {
      type: string;
      title: string;
      description: string;
      placeholder: string;
    };
    style: {
      type: string;
      title: string;
      description: string;
      placeholder: string;
    };
    titleStyle: {
      type: string;
      title: string;
      description: string;
      placeholder: string;
    };
    contentStyle: {
      type: string;
      title: string;
      description: string;
      placeholder: string;
    };
  };
  propertyOrder: string[];
};
export interface JSONSchemaEditorProps {
  /** 当前设计器的品牌色与主按钮色，优先于 options.theme。 */
  theme?: EditorTheme;
  /** 只对当前实例和弹层启用暗黑模式，默认关闭。 */
  darkMode?: boolean;
  /** 与 JSONEditor 共用的外观选项。 */
  options?: EditorAppearance;
  wideScreen?: any;
  /** 接收节点编辑或源码提交后的完整 Schema。 */
  onChange?: (data: any) => void;
  data?: any;
  /**
   * 锁定当前编辑器的节点结构，默认关闭。开启后仍可编辑标题和高级属性，
   * 字段名、类型、层级和顺序保持不变，Schema 源码视图强制只读。
   */
  lockStatus?: boolean;
  /** 外部 DOM 容器，随宿主组件一同卸载。 */
  element?: Element | DocumentFragment | null;
  jsonView?: any;
  jsonViewReadOnly?: any;
}
interface JSONSchemaEditorState {
  schemaStore: any;
}
/**
 * JSONSchema功能组件
 * @param props
 * @constructor
 */
declare class JSONSchemaEditor extends React$1.PureComponent<
  JSONSchemaEditorProps,
  JSONSchemaEditorState
> {
  /** 为当前设计器创建独立的 Schema Store，隔离不同实例的编辑状态。 */
  constructor(props: JSONSchemaEditorProps);
  /** 向子树注入 Store，指定外部容器时通过 Portal 保留宿主的 React 上下文。 */
  render(): React$1.JSX.Element;
}

export { JSONSchemaEditor as default };

export {};
