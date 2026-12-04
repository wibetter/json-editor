import { lazyControl } from '../../../../../shared/lazyControl';

/**
 * 提供源码视图的按需入口，在第一次渲染时加载 Ace 和 JSON 模式。
 */
export default lazyControl(() => import('./index'));
