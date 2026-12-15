/*
 * 集中加载文字、弹性布局、边框、圆角与背景等自定义样式渲染器。
 * 在统一入口注册 event-action，使完整构建和轻量构建使用相同的事件字段类型。
 */

// 复合样式控件随自定义渲染器入口注册，可直接使用相应 type 编辑报表样式。
import './TextStyle';
import './FlexStyle';
import './Border';
import './BorderRadius';
import './BackgroundStyle';
import { registerRenderer } from '$core/factory';
import EventAction from '$customRenderers/EventAction';

// 两个构建入口都从这里注册一次，轻量构建把组件模块替换为按需加载入口。
registerRenderer({ type: 'event-action', component: EventAction });
