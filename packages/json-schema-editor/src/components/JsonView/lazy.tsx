/*
 * 为轻量构建导出延迟加载的 Schema 源码视图，首次打开时再引入编辑器依赖。
 */

import { lazyControl } from '../../../../../shared/lazyControl';

/** 首次请求时导入 Ace 组件及其 JSON 模式。 */
export default lazyControl(() => import('./index'));
