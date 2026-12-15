/** 事件字段整体读写一张事件表。事件目录仅供面板选择，目标组件由画布提供。 */
export const initEventActionData = {
  type: 'event-action',
  title: '事件配置',
  isContainer: false,
  default: {},
  // 动作描述只用于编辑。默认目录随渲染器提供，Schema 只保存业务侧补充的定义。
  includeDefaultActions: true,
  actions: [],
  events: [
    { eventName: 'init', eventLabel: '初始化' },
    { eventName: 'click', eventLabel: '点击' },
    { eventName: 'change', eventLabel: '值变化' },
    { eventName: 'mouseenter', eventLabel: '鼠标移入' },
    { eventName: 'mouseleave', eventLabel: '鼠标移出' },
  ],
};
