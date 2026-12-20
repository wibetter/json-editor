/*
 * 维护字段类型到 React 渲染器的映射，提供装饰器、注册、注销和错误展示入口。
 * 注册时校验类型与组件、检查重名，并为渲染器注入编辑器的 Store。
 */

import * as React from 'react';
import { observable, runInAction } from 'mobx';
import { normalizeType } from '../../../../shared/normalizeType';
import { isRendererComponent, removeGlobalRenderer } from './catalog';
import withStore from '$core/withStore';
import { BaseRendererProps } from '$types/index';

// 字段订阅自己的类型，插件延迟加载或卸载时只刷新受影响的字段。
const renderers = observable.map<
  string,
  React.ComponentType<BaseRendererProps>
>(undefined, { deep: false });

export function getRenderer(type: unknown) {
  return renderers.get(normalizeType(type));
}

export interface WidgetConfig {
  type?: string;
  component?: React.ComponentType<any>;
  [key: string]: any;
}

export function Renderer(widgetConfig: WidgetConfig) {
  return function (component: React.ComponentType<any>) {
    const renderer = registerRenderer({
      ...widgetConfig,
      component: component,
    });
    return renderer?.component;
  };
}

// 注册渲染器
export function registerRenderer(
  widgetConfig: WidgetConfig,
): WidgetConfig | undefined {
  const type = normalizeType(widgetConfig?.type);
  if (!type) {
    console.warn('[json-editor]：注册渲染器失败，请设置渲染器对应的 type。');
    return;
  } else if (!isRendererComponent(widgetConfig.component)) {
    console.warn(
      '[json-editor]：注册渲染器失败，请设置渲染器对应的 component。',
    );
    return;
  }

  if (renderers.has(type)) {
    console.warn(
      `[json-editor]：注册渲染器失败，当前存在重名渲染器（${widgetConfig.type}），请尝试换一个 type。`,
    );
    return;
  }

  const renderer = withStore(widgetConfig.component);
  runInAction(() => renderers.set(type, renderer));
  return { ...widgetConfig, type };
}

// 注销渲染器
export function unRegisterRenderer(widgetConfig: WidgetConfig | string): void {
  const type = normalizeType(
    typeof widgetConfig === 'string' ? widgetConfig : widgetConfig?.type,
  );
  if (!type) return;
  removeGlobalRenderer(type);
  runInAction(() => renderers.delete(type));
}

export function loadRenderer(
  widgetSchema: any,
  path: string,
): React.ReactElement {
  const type = widgetSchema?.type;
  return (
    <div className="RuntimeError" role="alert">
      字段 <code>{path || '$'}</code> 缺少渲染器
      <code>{normalizeType(type) ? type : '（未指定类型）'}</code>
      ，请检查类型名或加载对应插件。
    </div>
  );
}
