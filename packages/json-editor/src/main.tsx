import * as React from 'react';
import ReactDOM from 'react-dom';
import { Provider } from 'mobx-react';
import RootJSONStore from '$store/index';
import JSONDataEditor from '$components/JSONDataEditor/index';
import './main.scss';

import {
  registerRenderer,
  Renderer,
  unRegisterRenderer,
  loadRenderer,
} from '$core/factory';
import { AddJSONCustomRenderer, getJSONCustomRenderer } from '$core/register';
import withStore from '$core/withStore';

export {
  Renderer,
  registerRenderer,
  unRegisterRenderer,
  loadRenderer,
  AddJSONCustomRenderer,
  getJSONCustomRenderer,
  withStore,
};

export { evalExpression } from './utils/expression';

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

  render() {
    const { element } = this.props;
    const { rootJSONStore } = this.state;

    const renderContent = (
      <Provider
        key={this.props.editorKey}
        JSONSchemaStore={rootJSONStore.JSONSchemaStore}
        JSONEditorStore={rootJSONStore.JSONEditorStore}
      >
        {/* @ts-ignore */}
        <JSONDataEditor {...this.props} />
      </Provider>
    );

    if (element) {
      ReactDOM.render(renderContent, element); // 挂载到指定位置
      return '';
    }
    return renderContent; // 直接输出dom元素
  }
}

export type { BaseRendererProps } from '$types/index';
export type { WidgetConfig } from '$core/factory';
