/*
 * 为渲染器注入当前编辑器的 Schema Store 与数据 Store。
 * 通过 MobX 的 observer 跟踪渲染时读取的状态，使字段能够响应数据变化。
 */

import * as React from 'react';
import { inject, observer } from 'mobx-react';
import { SchemaStore, JSONStore } from '$types/index';

interface Stores {
  JSONSchemaStore: SchemaStore;
  JSONEditorStore: JSONStore;
}

/** 将两个 Store 映射到渲染器属性，跳过对 memo 和 lazy 组件的重复观察包装。 */
export default function withStore<P extends object = {}>(
  rendererComponent: React.ComponentType<P>,
): React.ComponentType<
  P & { schemaStore?: SchemaStore; jsonStore?: JSONStore }
> {
  // memo 和 lazy 由 React 管理，重复包装 memo 会触发 MobX 的异常。
  const marker = (rendererComponent as any).$$typeof;
  const component =
    marker === Symbol.for('react.memo') || marker === Symbol.for('react.lazy')
      ? rendererComponent
      : observer(rendererComponent);
  const witchStoreRenderer = inject((stores: Stores) => ({
    schemaStore: stores.JSONSchemaStore,
    jsonStore: stores.JSONEditorStore,
  }))(component);

  return witchStoreRenderer;
}
