/*
 * 导出 Schema Store 构造函数，供每个设计器创建自己的状态实例。
 */

import JSONSchemaStore from './JSONSchemaStore';
// 非单例模式
const JSONStore = {
  schemaStore: JSONSchemaStore,
};

export default JSONStore;
