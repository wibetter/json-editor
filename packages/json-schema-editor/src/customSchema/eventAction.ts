/*
 * 注册事件配置字段及其高级配置。设计器用 JSON 编辑默认事件表，
 * JSONEditor 按同一份配置生成可视化事件和动作面板。
 */

import { TypeDataList } from '@wibetter/json-utils';
import { registerSchema } from '$core/registry';
import { buildPropsSchema, EDITABLE_PROPS } from '$core/schema';

registerSchema({
  type: 'event-action',
  label: '事件配置',
  isContainer: false,
  defaultSchema: TypeDataList['event-action'],
  propsSchema: buildPropsSchema({
    events: {
      type: 'json',
      title: '可用事件',
      description:
        '填写事件数组，每项包含 eventName、eventLabel，可附带 variables 变量目录。',
      default: TypeDataList['event-action'].events,
    },
    components: {
      type: 'json',
      title: '可用的目标组件',
      description:
        '填写组件数组，每项包含 id、label。所有组件默认支持八个通用动作，actions 仅限定其他动作。留空时由画布提供或手填 ID。',
      default: [],
    },
    includeDefaultActions: {
      type: 'boolean',
      title: '使用默认动作',
      description: '关闭后只展示实例和当前字段配置的动作。',
      default: true,
    },
    actions: {
      type: 'json',
      title: '可用动作',
      description:
        '填写动作数组，例如 [{"type":"highlight","label":"高亮","group":"图表","target":true,"params":true}]。同名定义覆盖共享配置。',
      default: [],
    },
    // 默认值就是以事件名为键的规则表，与 onEvent 的值一致，无需再包一层字段名。
    default: {
      type: 'json',
      title: '默认事件',
      jsonKind: 'object',
      description:
        '填写事件名和规则组成的 JSON 对象，例如 {"click":{"actions":[]}}。使用 {} 清空默认事件。',
      default: {},
    },
    readOnly: EDITABLE_PROPS.readOnly,
  }),
});
