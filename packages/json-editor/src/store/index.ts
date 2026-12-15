/*
 * 为单个编辑器创建根 Store，将 Schema 状态和表单数据状态放在同一实例中。
 * 两个子 Store 通过根实例访问彼此，以便结构变化时同步表单数据。
 */

import JSONSchemaStore from './JSONSchemaStore';
import JSONEditorStore from './JSONEditorStore';

class RootJSONStore {
  JSONSchemaStore: JSONSchemaStore;
  JSONEditorStore: JSONEditorStore;

  constructor() {
    this.JSONSchemaStore = new JSONSchemaStore(this);
    this.JSONEditorStore = new JSONEditorStore(this);
  }
}

export default RootJSONStore;
