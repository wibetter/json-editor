/*
 * 统一加载公共字段，并注册富文本、颜色、JSON、代码、HTML 和公式的延迟加载入口。
 * 首次展示相应字段时导入实际组件并接入 MobX 观察。
 */

import './base';
import type * as React from 'react';
import { observer } from 'mobx-react';
import { registerRenderer } from '$core/factory';
import {
  type ControlPlaceholder,
  lazyControl,
} from '../../../../shared/lazyControl';

/**
 * 在唯一的注册入口登记指定 type 的渲染器。实际显示字段时调用 load，导入默认组件并接入 MobX 观察。
 */
function registerLazyRenderer(
  type: string,
  load: () => Promise<{ default: React.ComponentType<any> }>,
  placeholder?: ControlPlaceholder,
) {
  const component = lazyControl(
    async () => ({ default: observer((await load()).default) }),
    placeholder,
  );
  registerRenderer({ type, component });
}

registerLazyRenderer('text-editor', () => import('./TextEditor'), 'input');
registerLazyRenderer('color', () => import('./ColorFormV3'), 'input');
registerLazyRenderer('json', () => import('./JsonForm'));
registerLazyRenderer('codearea', () => import('./CodeAreaForm'));
registerLazyRenderer('css-code', () => import('$customRenderers/CssCode'));
registerLazyRenderer('htmlarea', () => import('./HtmlAreaForm'));
registerLazyRenderer('input-formula', () => import('./InputFormula'), 'input');
