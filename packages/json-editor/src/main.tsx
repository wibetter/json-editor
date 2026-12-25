/*
 * 作为 JSONEditor 的公共入口，为每个编辑器实例创建并注入独立的根 Store。
 * 支持按 editorKey 切换文档，导出渲染器注册、主题设置、表达式求值和事件配置类型。
 */

import * as React from 'react';
import { createPortal } from 'react-dom';
import { EditorStoreContext } from '$store/context';
import RootJSONStore from '$store/index';
import JSONDataEditor from '$components/JSONDataEditor/index';
import type { EditorTheme } from '../../../shared/EditorTheme';
import '../../../shared/theme.scss';
import './main.scss';

import {
  registerRenderer,
  Renderer,
  unRegisterRenderer,
  loadRenderer,
} from '$core/factory';
import {
  AddJSONCustomRenderer,
  getJSONCustomRenderer,
  installRendererListener,
} from '$core/register';
import withStore from '$core/withStore';
import type { FormulaVariable } from './renderers/InputFormula/variables';
import { ActionCatalog } from './customRenderers/EventAction/catalog';
import type {
  EventActionOption,
  EventPanelOptions,
} from './customRenderers/EventAction/catalog';
export type {
  EventActionField,
  EventActionOption,
  EventComponent,
  EventOption,
  EventPanelOptions,
} from './customRenderers/EventAction/catalog';
export type {
  ActionBranch,
  ComponentAction,
  ComponentEvents,
  EventRule,
  EventRowPath,
} from './customRenderers/EventAction/types';
export type { ActionParameterSchema } from './customRenderers/EventAction/parameters';
export type { FormulaVariable } from './renderers/InputFormula/variables';

export {
  Renderer,
  registerRenderer,
  unRegisterRenderer,
  loadRenderer,
  AddJSONCustomRenderer,
  getJSONCustomRenderer,
  withStore,
};

export type { EditorTheme } from '../../../shared/EditorTheme';
export { setBrandColor, setPrimaryButtonColor } from './utils/colorHelper';
export { clearEditorCache } from './utils/webCache';
export {
  evalExpression,
  compileExpression,
  compileTemplate,
  validateTemplateExpressions,
} from './formula';
export type { FormulaOptions, FormulaFunction, FormulaMode } from './formula';

/** 注册通用事件动作描述，返回撤销本次注册的函数。注册只扩展配置面板，不执行动作。 */
export const registerEventAction: (action: EventActionOption) => () => void =
  ActionCatalog.register;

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
  rootJSONStore: RootJSONStore;
}

/**
 * JSONEditor功能组件
 * @param props
 * @constructor
 */
export default class JSONEditor extends React.PureComponent<
  JSONEditorProps,
  JSONEditorState
> {
  /** 组件静态方法与同名导出共用一个注册表，便于直接通过 JSONEditor 扩展动作。 */
  static readonly registerEventAction = registerEventAction;
  private releaseRendererListener?: () => void;

  /** 挂载时接入共享的渲染器注册监听器，保留本实例的清理函数。 */
  componentDidMount() {
    this.releaseRendererListener = installRendererListener();
  }

  /** 释放本实例对消息监听器的引用，最后一个编辑器卸载时停止监听。 */
  componentWillUnmount() {
    this.releaseRendererListener?.();
    this.releaseRendererListener = undefined;
  }

  /** 记录初始文档标识，并为当前编辑器创建独立的根 Store。 */
  constructor(props: JSONEditorProps) {
    super(props);
    this.state = {
      editorKey: props.editorKey,
      rootJSONStore: new RootJSONStore(), // 初始化一份rootJSONStore
    };
  }

  /**
   * 根据 editorKey 判断是否切换文档。切换时创建独立的根 Store，避免沿用前一文档的数据和回调。
   * 返回 null 时由当前 Store 继续处理受控属性更新。
   */
  static getDerivedStateFromProps(
    props: JSONEditorProps,
    state: JSONEditorState,
  ) {
    return props.editorKey === state.editorKey
      ? null
      : { editorKey: props.editorKey, rootJSONStore: new RootJSONStore() };
  }

  /** 按 editorKey 挂载数据和 Schema 上下文，传入外部容器时将编辑器渲染到该容器。 */
  render() {
    const { element, options = {} } = this.props;
    const { rootJSONStore } = this.state;

    const renderContent = (
      <EditorStoreContext.Provider
        key={JSON.stringify([this.props.editorKey, options.documentVersion])}
        value={rootJSONStore}
      >
        <JSONDataEditor
          {...this.props}
          schemaStore={rootJSONStore.JSONSchemaStore}
          jsonStore={rootJSONStore.JSONEditorStore}
        />
      </EditorStoreContext.Provider>
    );

    // 外部容器沿用宿主的 React 根，切换容器或卸载时同步清理子树。
    return element ? createPortal(renderContent, element) : renderContent;
  }
}

export type { BaseRendererProps } from '$types/index';
export type { WidgetConfig } from '$core/factory';
