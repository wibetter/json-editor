import type * as React from 'react';
import { normalizeType } from '../../../../shared/normalizeType';
import { getRenderer, registerRenderer, WidgetConfig } from './factory';
import {
  getJSONCustomRenderer,
  globalRendererKeys,
  isRendererComponent,
} from './catalog';

export { getJSONCustomRenderer };

/** 消息只传类型，组件统一从当前页面的全局目录中解析。 */
function registerGlobalRenderer(type: string) {
  if (!normalizeType(type) || getRenderer(type)) return;
  const component = getJSONCustomRenderer(type);
  if (component) registerRenderer({ type, component });
}

export function autoPreRegisterJSONEditorCustomRenderers() {
  if (typeof window === 'undefined') return;
  Object.keys(window.JSONEditorCustomRenderers || {}).forEach(
    registerGlobalRenderer,
  );
}

function handleRendererMessage(event: MessageEvent) {
  if (event.data?.type === 'json-editor-renderer-register-event') {
    registerGlobalRenderer(event.data.jsonRenderer?.type);
  }
}

let listenerCount = 0;

function releaseRendererListener() {
  if (--listenerCount === 0) {
    window.removeEventListener('message', handleRendererMessage);
  }
}

/** 同一入口的编辑器共享一个监听器，最后一个实例卸载时移除。 */
export function installRendererListener() {
  if (typeof window === 'undefined') return;
  if (listenerCount === 0) {
    autoPreRegisterJSONEditorCustomRenderers();
    window.addEventListener('message', handleRendererMessage);
  }
  listenerCount++;
  return releaseRendererListener;
}

// 保留在导入编辑器前登记插件的用法。
autoPreRegisterJSONEditorCustomRenderers();

export function AddJSONCustomRenderer(
  componentType: string,
  rendererComponent: React.ComponentType<any> | WidgetConfig,
) {
  const type = normalizeType(componentType);
  if (typeof window === 'undefined' || !type) return undefined;
  if (
    !isRendererComponent(rendererComponent) &&
    !isRendererComponent(rendererComponent?.component)
  )
    return undefined;
  if (getRenderer(type) || globalRendererKeys(type).length) {
    console.warn(`[json-editor]：注册渲染器失败，存在重名渲染器(${type})。`);
    return undefined;
  }

  const catalog = (window.JSONEditorCustomRenderers ??= Object.create(null));
  Object.defineProperty(catalog, type, {
    value: rendererComponent,
    configurable: true,
    enumerable: true,
    writable: true,
  });
  return componentType;
}
