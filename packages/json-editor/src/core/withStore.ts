/*
 * 为渲染器注入当前编辑器的 Schema Store 与数据 Store。
 * 通过 MobX 的 observer 跟踪渲染时读取的状态，使字段能够响应数据变化。
 */

import * as React from 'react';
import { observer } from 'mobx-react';
import { EditorStoreContext } from '$store/context';
import { SchemaStore, JSONStore } from '$types/index';

// date 与 date-time 等类型可以使用同一个组件。MobX 会原地标记类组件，重复调用
// observer 会抛出异常。仅按组件缓存观察结果，Store 由当前编辑器的 Context 提供。
const observed = new WeakMap<
  React.ComponentType<any>,
  React.ComponentType<any>
>();

/** 将两个 Store 映射到渲染器属性，跳过对 memo 和 lazy 组件的重复观察包装。 */
export default function withStore<P extends object = {}>(
  rendererComponent: React.ComponentType<P>,
) {
  // memo 和 lazy 由 React 管理，重复包装 memo 会触发 MobX 的异常。
  const marker = (rendererComponent as any).$$typeof;
  let component = observed.get(rendererComponent);
  if (!component) {
    component =
      marker === Symbol.for('react.memo') || marker === Symbol.for('react.lazy')
        ? rendererComponent
        : observer(rendererComponent);
    observed.set(rendererComponent, component);
  }
  const Observed = component;
  type Props = P & { schemaStore?: SchemaStore; jsonStore?: JSONStore };
  return React.forwardRef<unknown, Props>(function StoreRenderer(props, ref) {
    const stores = React.useContext(EditorStoreContext);
    return React.createElement(Observed, {
      ...props,
      ...(stores && {
        schemaStore: stores.JSONSchemaStore,
        jsonStore: stores.JSONEditorStore,
      }),
      ref,
    });
  });
}
