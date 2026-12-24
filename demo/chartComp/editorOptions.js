/**
 * 给每个 Demo 实例创建独立的事件选项，避免多实例共用可编辑的数组。
 * events 描述图表能触发的事件及其变量，variables 提供页面上下文。
 * components 列出可联动的组件，cmpActions 定义选中目标后可设置的动作参数。
 * 已选动作保存在 jsonData.cmpEvent.onEvent 中，预览页只演示配置过程。
 */
export function createEventOptions() {
  return {
    // 「点击地区」已有两条动作，「初始化」留给用户通过「添加事件」自行配置。
    events: [
      {
        eventName: 'click',
        eventLabel: '点击地区',
        variables: [
          { label: '地区', value: 'event.data.region' },
          { label: '成交额', value: 'event.data.total' },
        ],
      },
      { eventName: 'init', eventLabel: '初始化' },
    ],
    variables: [{ label: '当前用户', value: 'context.user.name' }],
    components: [{ id: 'sales', label: '销售卡片', actions: ['highlight'] }],
    cmpActions: [
      {
        type: 'highlight',
        label: '高亮销售卡片',
        description: '切换目标卡片的高亮状态。',
        target: true,
        fields: [
          { name: 'active', label: '开启高亮', type: 'boolean', default: true },
        ],
      },
    ],
  };
}
