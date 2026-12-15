/*
 * 提供轻量构建的事件字段入口，首次展示时加载面板及其公式编辑依赖。
 * 为延迟加载的面板接入 MobX 观察，使字段值变化能更新事件列表。
 */

import { observer } from 'mobx-react';
import { lazyControl } from '../../../../../shared/lazyControl';
import type { BaseRendererProps } from '$types/index';

/** 轻量入口首次展示字段时再加载事件面板及公式弹窗。实际读取字段的类也需订阅 Store。 */
export default lazyControl<BaseRendererProps>(async () => ({
  default: observer((await import('./index')).default),
}));
