import type * as React from 'react';
import { normalizeType } from '../../../../shared/normalizeType';

export function isRendererComponent(
  value: any,
): value is React.ComponentType<any> {
  return (
    typeof value === 'function' ||
    value?.$$typeof === Symbol.for('react.forward_ref') ||
    value?.$$typeof === Symbol.for('react.memo') ||
    value?.$$typeof === Symbol.for('react.lazy')
  );
}

/** 兼容宿主预先按原始大小写写入的目录，仅读取自有条目。 */
export function globalRendererKeys(type: string) {
  if (typeof window === 'undefined') return [];
  const key = normalizeType(type);
  return Object.keys(window.JSONEditorCustomRenderers || {}).filter(
    (name) => normalizeType(name) === key,
  );
}

export function removeGlobalRenderer(type: string) {
  for (const key of globalRendererKeys(type)) {
    delete window.JSONEditorCustomRenderers![key];
  }
}

/** 全局目录既可保存组件本身，也可保存包含 component 的描述对象。 */
export function getJSONCustomRenderer(type: string) {
  const [key] = globalRendererKeys(type);
  if (!key) return undefined;
  const entry = window.JSONEditorCustomRenderers?.[key];
  const component = isRendererComponent(entry) ? entry : entry?.component;
  return isRendererComponent(component) ? component : undefined;
}
