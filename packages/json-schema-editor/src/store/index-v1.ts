/*
 * 为旧版调用方导出共享的 Schema Store 实例，沿用 jsonSchemaStore 属性名。
 */

import JSONSchemaStore from './JSONSchemaStore';

// 单例模式
const JSONStore = {
  jsonSchemaStore: new JSONSchemaStore(),
};

export default JSONStore;
