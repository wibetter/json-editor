import * as React from 'react';
import ReactDOM from 'react-dom';
import { Provider } from 'mobx-react';
import JSONStore from '$store/index';
import JSONSchema from '$components/JSONSchemaEditor/index';
import { BaseRendererProps } from '$types/index';
// 导入内置 Schema
import '$schema/index';

export interface JSONSchemaEditorProps {
  wideScreen?: any;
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
export default class JSONSchemaEditor extends React.PureComponent<
  JSONSchemaEditorProps,
  JSONSchemaEditorState
> {
  constructor(props: JSONSchemaEditorProps) {
    super(props);

    this.state = {
      schemaStore: new (JSONStore.schemaStore as any)(),
    };
  }

  render() {
    const { element } = this.props;
    const { schemaStore } = this.state;

    const renderContent = (
      <Provider schemaStore={schemaStore}>
        <JSONSchema {...(this.props as BaseRendererProps)} />
      </Provider>
    );

    // 外部容器沿用宿主的 React 根，切换容器或卸载时同步清理子树。
    return element
      ? ReactDOM.createPortal(renderContent, element)
      : renderContent;
  }
}

import { schemaRegistry, registerSchema, buildPropsSchema } from '$core/index';
import type { SchemaDescriptor } from '$core/index';
export { schemaRegistry, registerSchema, buildPropsSchema };
export type { SchemaDescriptor };
