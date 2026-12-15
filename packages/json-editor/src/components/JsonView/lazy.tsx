/*
 * 为轻量构建导出源码视图的延迟加载组件，将 Ace 相关依赖推迟到首次显示源码时加载。
 */

import { lazyControl } from '../../../../../shared/lazyControl';

/**
 * 提供源码视图的按需入口，在第一次渲染时加载 Ace 和 JSON 模式。
 */
export default lazyControl(() => import('./index'));
