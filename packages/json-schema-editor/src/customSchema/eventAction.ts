/*
 * 注册事件配置字段。设计器只维护字段展示及内置动作开关，事件、目标组件、动作、
 * 上下文变量、默认规则和只读状态由 JSONEditor 实例提供，不复制到新建的 Schema。
 */

import { registerSchema } from '$core/registry';
import { buildPropsSchema } from '$core/schema';

registerSchema({
  type: 'event-action',
  label: '事件配置',
  isContainer: false,
  // 使用最小字段定义，避免把工具包的内置事件目录和默认规则写入业务 Schema。
  defaultSchema: {
    type: 'event-action',
    title: '事件配置',
    isContainer: false,
    includeDefaultActions: true,
  },
  propsSchema: buildPropsSchema({
    includeDefaultActions: {
      type: 'boolean',
      title: '使用默认动作',
      description: '关闭后只展示注册的自定义动作和实例提供的组件特性动作。',
      default: true,
    },
  }),
});
