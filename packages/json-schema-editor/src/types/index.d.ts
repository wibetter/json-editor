/*
 * 声明 Schema 节点、Store 接口及树节点渲染器接收的字段路径和回调类型。
 */

import * as React from 'react';

// JSON Schema 相关类型
export interface JSONSchema {
  type: string;
  /** 从根对象开始的点分数据路径，留空时沿用字段原有的 key 路径。 */
  name?: string;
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
  /** 对象以无边框的折叠分组展示，默认关闭。 */
  grouped?: boolean;
  [key: string]: any;
}

// Store 类型
export interface SchemaStore {
  pageScreen?: string;
  [key: string]: any;
}

export interface JSONStore {
  /** 按键路径读取字段的当前数据快照。 */
  getJSONDataByKeyRoute: (keyRoute: string) => any;
  /** 把控件提交的值写入指定键路径。 */
  updateFormValueData: (keyRoute: string, value: any) => void;
  keyRoute: string;
  jsonKey: string;
  nodeKey: string;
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

export interface StoresInterface {
  JSONSchemaStore: SchemaStore;
  JSONEditorStore: JSONStore;
}

// 组件通用 Props
export interface BaseRendererProps {
  parentType: string;
  jsonKey?: string;
  indexRoute: string;
  keyRoute?: string;
  nodeKey?: string;
  targetJsonSchema: JSONSchema;
  schemaStore: SchemaStore;
  jsonStore?: JSONStore;
  /** 由外部接管当前字段的值变更。 */
  onChange?: (value: any) => void;
  isFixed?: any;
  [key: string]: any;
}
