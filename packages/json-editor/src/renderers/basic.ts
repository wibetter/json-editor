import './base';
import type * as React from 'react';
import { observer } from 'mobx-react';
import { registerRenderer } from '$core/factory';
import { lazyControl } from '../../../../shared/lazyControl';

function registerLazyRenderer(
  type: string,
  load: () => Promise<{ default: React.ComponentType<any> }>,
) {
  const component = lazyControl(async () => ({
    default: observer((await load()).default),
  }));
  registerRenderer({ type, component });
}

registerLazyRenderer('text-editor', () => import('./TextEditor'));
registerLazyRenderer('color', () => import('./ColorFormV3'));
registerLazyRenderer('json', () => import('./JsonForm'));
registerLazyRenderer('codearea', () => import('./CodeAreaForm'));
registerLazyRenderer('htmlarea', () => import('./HtmlAreaForm'));
