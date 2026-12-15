/*
 * 声明 Schema、Store 和渲染器公共属性的 TypeScript 接口，统一字段路径与数据读写约定。
 * 补充 MobX Provider、SVG 组件导入和浏览器全局渲染器目录的类型声明。
 */

// 全局类型声明

import * as React from 'react';

// JSON Schema 相关类型
export interface JSONSchema {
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

// Store 类型
export interface SchemaStore {
  pageScreen?: string;
  [key: string]: any;
}

export interface JSONStore {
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

export interface StoresInterface {
  JSONSchemaStore: SchemaStore;
  JSONEditorStore: JSONStore;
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

// MobX 类型声明已在 node_modules/mobx/lib/mobx.d.ts 中定义

declare module 'mobx-react' {
  export class Provider extends React.Component<any> {}
}

// lodash 和 antd 的类型声明已在 node_modules 中提供

// SVG 文件类型声明
declare module '$assets/img/*.svg' {
  const content: React.ComponentType<any>;
  export default content;
}

declare module '*.svg' {
  const content: React.ComponentType<any>;
  export default content;
}

// Window 接口扩展
declare global {
  interface Window {
    JSONEditorCustomRenderers?: Record<string, any>;
  }
}
