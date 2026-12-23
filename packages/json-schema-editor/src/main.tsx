/*
 * 提供 JSONSchemaEditor 组件及字段类型扩展接口，加载内置描述并为每个实例创建独立的 Store。
 * 支持在当前位置渲染，也可通过 React Portal 挂载到宿主指定的容器。
 */

import * as React from 'react';
import ReactDOM from 'react-dom';
import { Provider } from 'mobx-react';
import JSONStore from '$store/index';
import JSONSchema from '$components/JSONSchemaEditor/index';
import { BaseRendererProps } from '$types/index';
// 导入内置 Schema
import '$schema/index';
import type {
  EditorAppearance,
  EditorTheme,
} from '../../../shared/EditorTheme';
import '../../../shared/theme.scss';

export type { EditorTheme } from '../../../shared/EditorTheme';
export {
  setBrandColor,
  setPrimaryButtonColor,
} from '../../../shared/colorHelper';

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
export default class JSONSchemaEditor extends React.PureComponent<
  JSONSchemaEditorProps,
  JSONSchemaEditorState
> {
  /** 为当前设计器创建独立的 Schema Store，隔离不同实例的编辑状态。 */
  constructor(props: JSONSchemaEditorProps) {
    super(props);

    this.state = {
      schemaStore: new (JSONStore.schemaStore as any)(),
    };
  }

  /** 向子树注入 Store，指定外部容器时通过 Portal 保留宿主的 React 上下文。 */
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
