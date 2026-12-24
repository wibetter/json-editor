/*
 * 声明组件、页面、弹窗消息、服务和广播等内置动作的配置数据。
 * 通过目标要求、固定参数和附加参数描述生成对应的动作编辑表单。
 */

import type { EventActionOption } from './catalog';

/** 所有目标组件默认支持的动作。定义集中在这里，组件无需逐个声明这些动作。 */
const commonComponentActions: EventActionOption[] = [
  {
    type: 'setValue',
    label: '更新组件数据',
    group: '组件',
    target: true,
    fields: [
      { name: 'value', label: '组件数据', type: 'value', required: true },
    ],
    description: '把固定值或事件数据传给目标组件。',
  },
  {
    type: 'reload',
    label: '刷新组件',
    group: '组件',
    target: true,
    params: true,
    description: '使用指定参数重新加载目标组件的数据。',
  },
  {
    type: 'show',
    label: '显示组件',
    group: '组件',
    target: true,
    description: '将目标组件切换为显示状态。',
  },
  {
    type: 'hidden',
    label: '隐藏组件',
    group: '组件',
    target: true,
    description: '将目标组件切换为隐藏状态。',
  },
  {
    type: 'enabled',
    label: '启用组件',
    group: '组件',
    target: true,
    description: '允许用户操作目标组件。',
  },
  {
    type: 'disabled',
    label: '禁用组件',
    group: '组件',
    target: true,
    description: '禁止用户操作目标组件。',
  },
  {
    type: 'reset',
    label: '重置组件',
    group: '组件',
    target: true,
    description: '恢复目标组件的初始数据。',
  },
  {
    type: 'submit',
    label: '提交表单',
    group: '组件',
    target: true,
    description: '触发目标表单的提交操作。',
  },
];

/** 用内置类型标识判定通用能力，避免用户修改分组或标题后改变目标范围。 */
export const commonComponentActionTypes: ReadonlySet<string> = new Set(
  commonComponentActions.map((action) => action.type),
);

/** 通用组件动作排在目录首组，其他动作沿用各自的目标和参数配置。 */
export const defaultEventActions: EventActionOption[] = [
  ...commonComponentActions,
  {
    type: 'url',
    label: '跳转链接',
    group: '页面',
    fields: [
      { name: 'url', label: '页面地址', required: true, rows: 3 },
      { name: 'blank', label: '新窗口打开', type: 'boolean', default: true },
    ],
    paramsLabel: '页面参数',
    params: true,
    description: '跳转至指定链接的页面。',
  },
  {
    type: 'refresh',
    label: '刷新页面',
    group: '页面',
    description: '请求宿主重新加载当前页面。',
  },
  {
    type: 'goBack',
    label: '后退页面',
    group: '页面',
    description: '请求宿主返回上一个页面。',
  },
  {
    type: 'dialog',
    label: '打开弹窗',
    group: '弹窗消息',
    target: true,
    params: true,
    description: '打开目标弹窗并传入参数。',
  },
  {
    type: 'closeDialog',
    label: '关闭弹窗',
    group: '弹窗消息',
    target: true,
    description: '关闭指定的弹窗。',
  },
  {
    type: 'toast',
    label: '消息提醒',
    group: '弹窗消息',
    schemaData: {
      type: 'object',
      properties: {
        msg: { type: 'textarea', title: '消息内容', isRequired: true },
        msgType: {
          type: 'select',
          title: '消息类型',
          default: 'info',
          options: [
            { label: '提示', value: 'info' },
            { label: '成功', value: 'success' },
            { label: '警告', value: 'warning' },
            { label: '错误', value: 'error' },
          ],
        },
      },
    },
    description: '展示一条提示消息。',
  },
  {
    type: 'ajax',
    label: '发送请求',
    group: '服务',
    schemaData: {
      type: 'object',
      properties: {
        api: {
          type: 'object',
          title: '请求配置',
          allowText: true,
          isRequired: true,
          properties: {
            url: { type: 'input', title: '接口地址', isRequired: true },
            method: {
              type: 'select',
              title: '请求方法',
              ignoreCase: true,
              default: 'get',
              options: [
                'get',
                'post',
                'put',
                'patch',
                'delete',
                'head',
                'options',
              ].map((value) => ({ label: value.toUpperCase(), value })),
            },
            headers: { type: 'json', title: '请求头' },
            data: { type: 'json', title: '请求数据' },
          },
        },
      },
    },
    params: true,
    description: '通过宿主提供的服务请求数据，可为结果设置输出变量。',
  },
  {
    type: 'broadcast',
    label: '广播事件',
    group: '其他',
    fields: [{ name: 'eventName', label: '广播事件名', required: true }],
    params: true,
    description: '由宿主向订阅指定事件的组件发送参数。',
  },
  {
    type: 'condition',
    label: '条件分支',
    group: '流程控制',
    flow: 'condition',
    description: '按顺序判断分支条件，最后一个分支可留空作为兜底。',
  },
  {
    type: 'loop',
    label: '循环',
    group: '流程控制',
    flow: 'loop',
    fields: [
      {
        name: 'items',
        label: '循环数据',
        type: 'value',
        required: true,
        placeholder: '数组或 ${event.data.rows}',
      },
      { name: 'itemVar', label: '当前项变量', default: 'item' },
      { name: 'indexVar', label: '索引变量', default: 'index' },
    ],
  },
  {
    type: 'parallel',
    label: '并行分支',
    group: '流程控制',
    flow: 'parallel',
    description: '分支共享外层变量，分支内的动作结果只供本分支使用。',
  },
  { type: 'break', label: '跳出循环', group: '流程控制', flow: 'break' },
  {
    type: 'continue',
    label: '继续下一轮',
    group: '流程控制',
    flow: 'continue',
  },
];
