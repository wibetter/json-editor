/*
 * 集中加载文字、弹性布局、边框、圆角与背景等自定义样式渲染器。
 * 在统一入口注册 event-action，使所有入口使用相同的事件字段类型。
 */

// 复合样式控件随自定义渲染器入口注册，可直接使用相应 type 编辑报表样式。
import './TextStyle';
import './FlexStyle';
import './Border';
import './BorderRadius';
import './BackgroundStyle';
import { registerRenderer } from '$core/factory';
import EventAction from '$customRenderers/EventAction/lazy';

// 此处仅登记一次异步组件，真正的事件面板在字段首次进入视图时加载。
registerRenderer({ type: 'event-action', component: EventAction });
