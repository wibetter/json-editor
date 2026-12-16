import React from 'react';
import ReactDOM from 'react-dom';
import Editor from '@wibetter/json-editor';
import BasicEditor from '@wibetter/json-editor/esm/basic.mjs';
import SchemaEditor, { schemaRegistry } from '@wibetter/json-schema-editor';
import css from '@wibetter/json-editor/lib/index.css';

const root = document.getElementById('root');
document.head.appendChild(document.createElement('style')).textContent = css;
/** 等待当前浮层定位或按需模块加载，避免访问尚未挂载的内容。 */
const wait = (ms = 60) => new Promise((resolve) => setTimeout(resolve, ms));

/** 在实际弹窗及浮层中查找控件，缺失时把选择器保留在浏览器测试报告中。 */
function find(selector, scope = document) {
  const node = scope.querySelector(selector);
  if (!node) throw Error('缺少 ' + selector);
  return node;
}

/** 按实际用户看到的名称点选动作，覆盖搜索过滤后的列表。 */
function clickText(selector, label) {
  const button = [...document.querySelectorAll(selector)].find(
    (node) => node.textContent.replace(/\s/g, '') === label,
  );
  if (!button) throw Error('未找到 ' + label);
  button.click();
}

/** 使用原生 setter 模拟键盘输入，触发 React 的受控字段更新。 */
function type(selector, value) {
  const node = find(selector);
  Object.getOwnPropertyDescriptor(
    Object.getPrototypeOf(node),
    'value',
  ).set.call(node, value);
  node.dispatchEvent(new Event('input', { bubbles: true }));
}

/** 比较实际序列化结果，确保面板的搜索词、折叠状态和草稿没有进入配置。 */
function expect(value, expected, label) {
  if (JSON.stringify(value) !== JSON.stringify(expected))
    throw Error(label + JSON.stringify({ value, expected }));
}

// 两个入口共用候选目录和上下文，实际配置的事件与动作从各自的 jsonData 读取。
const panelOptions = {
  cache: false,
  events: [
    {
      eventName: 'pick',
      eventLabel: '选中地区',
      variables: [{ label: '地区', value: 'event.data.region' }],
    },
  ],
  variables: [
    { label: '上下文', children: [{ label: '用户', value: 'context.user' }] },
  ],
  cmpActions: [
    {
      type: 'highlight',
      label: '高亮销售卡片',
      target: true,
      fields: [
        { name: 'active', label: '开启高亮', type: 'boolean', default: true },
        { name: 'title', label: '高亮标题', required: true },
      ],
    },
  ],
};

/** 验证真实设计器高级面板仅提供字段展示和内置动作开关。 */
async function design() {
  const field = schemaRegistry.getDefaultSchema('event-action');
  const schema = {
    type: 'object',
    properties: { onEvent: field },
    propertyOrder: ['onEvent'],
  };
  ReactDOM.render(React.createElement(SchemaEditor, { data: schema }), root);
  find('.anticon-setting').click();
  const settings = find('.advance-config-model');
  find('[id$="-includeDefaultActions"]', settings);
  for (const key of [
    'events',
    'variables',
    'components',
    'actions',
    'default',
    'readOnly',
  ]) {
    expect(
      settings.querySelector('[id$="-' + key + '"]'),
      null,
      '设计器不配置 ' + key,
    );
  }
  ReactDOM.unmountComponentAtNode(root);
  return field;
}

/** 验证完整和按需入口的事件回显、编辑、规则写回及字段隔离。 */
async function check(EditorComponent, field) {
  const writes = [];
  const components = [
    { id: 'sales', label: '销售图', actions: ['highlight'] },
    { id: 'report', label: '报告', actions: [] },
  ];
  const savedRules = { pick: { actions: [] } };
  let data = { cmpEvent: { onEvent: savedRules }, sibling: '不参与联动' };
  /** 模拟宿主先传入规则，再通过数据更新清空或切换当前组件。 */
  function render() {
    const cmpEvent = {
      type: 'object',
      properties: { onEvent: field },
      propertyOrder: ['onEvent'],
    };
    ReactDOM.render(
      React.createElement(EditorComponent, {
        schemaData: {
          type: 'object',
          properties: { cmpEvent, sibling: { type: 'input' } },
          propertyOrder: ['cmpEvent', 'sibling'],
        },
        jsonData: data,
        options: { ...panelOptions, components },
        onChange: (next) => {
          writes.push(next);
          data = next;
        },
      }),
      root,
    );
  }
  render();
  await wait(300);
  find('.je-event-panel > button').click();
  await wait();
  find('.ant-dropdown-menu-item-disabled');
  expect(
    document.querySelectorAll('.ant-dropdown-menu-item').length,
    1,
    '仅列出 options.events',
  );
  document.body.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
  find('[aria-label="添加动作：选中地区"]').click();
  await wait();
  find('.je-action-modal .ant-btn-primary').click();
  find('.je-action-modal [role=alert]');
  type('[aria-label="搜索执行动作"]', '跳转');
  clickText('.je-action-groups button', '跳转链接');
  type('[aria-label="页面地址"]', '/draft');
  find('.je-action-modal .ant-modal-close').click();
  expect(writes.length, 0, '取消不写入');

  find('[aria-label="添加动作：选中地区"]').click();
  find('.je-action-line .ant-select-selector').dispatchEvent(
    new MouseEvent('mousedown', { bubbles: true }),
  );
  await wait();
  expect(
    document.querySelectorAll('.ant-select-item-option').length,
    2,
    '更新组件数据可选择所有目标',
  );
  find('.ant-select-item-option').click();
  find('[aria-label="组件数据公式"]').click();
  await wait();
  expect(
    document.querySelector('.je-formula-list [title="sibling"]'),
    null,
    '隔离兄弟字段',
  );
  find('.je-formula-list [title="context.user"]');
  find('.je-formula-list [title="event.data.region"]').click();
  find('.je-formula-modal .ant-btn-primary').click();
  type('[aria-label="输出变量"]', 'selected');
  find('.je-action-modal .ant-btn-primary').click();
  expect(writes.length, 1, '一次写回');
  expect(
    data.cmpEvent.onEvent.pick.actions[0],
    {
      actionType: 'setValue',
      componentId: 'sales',
      args: { value: '${event.data.region}' },
      outputVar: 'selected',
      ignoreError: false,
    },
    '动作协议',
  );

  find('[aria-label="添加动作：选中地区"]').click();
  clickText('.je-action-groups button', '消息提醒');
  find('[aria-label="消息内容公式"]').click();
  find('.je-formula-list [title="event.data.selected"]').click();
  find('.je-formula-modal .ant-btn-primary').click();
  find('.je-action-modal .ant-btn-primary').click();
  find('[aria-label="下移"]').click();
  expect(data.cmpEvent.onEvent.pick.actions[0].actionType, 'toast', '调整顺序');
  find('[aria-label="下移"]').click();
  find('[aria-label="编辑动作：消息提醒"]').click();
  // 点击混合模板内的变量，确认后应保留前后文本。
  type('[aria-label="消息内容"]', '已选 ${event.data.selected} 地区');
  find('[aria-label="消息内容"]').setSelectionRange(8, 8);
  find('[aria-label="消息内容公式"]').click();
  expect(
    find('.je-formula-source').value,
    'event.data.selected',
    '识别已有占位符',
  );
  find('.je-formula-modal .ant-btn-primary').click();
  type('[aria-label="执行条件"]', 'event.data.selected !== 0');
  type('[aria-label="阻断条件"]', 'false');
  type('[aria-label="阻止默认行为"]', 'event.data.selected === 1');
  find('[aria-label="忽略错误"]').click();
  find('.je-action-modal .ant-btn-primary').click();
  find('[aria-label="事件设置：选中地区"]').click();
  find('[aria-label="事件防抖"]').click();
  type('[aria-label="等待时间"]', '5');
  find('[aria-label="事件埋点"]').click();
  type('[aria-label="埋点 ID"]', 'select-region');
  type('[aria-label="埋点名称"]', '选择地区');
  find('.ant-modal-footer .ant-btn-primary').click();
  expect(data.cmpEvent.onEvent.pick.debounce, { wait: 5 }, '防抖设置');
  expect(
    data.cmpEvent.onEvent.pick.track,
    { id: 'select-region', name: '选择地区' },
    '埋点设置',
  );

  // 条件和混合模板应按输入内容保存，并且仅写入当前事件字段。
  const message = data.cmpEvent.onEvent.pick.actions[1];
  expect(message.actionType, 'toast', '保留排序后的动作类型');
  expect(message.args.msg, '已选 ${event.data.selected} 地区', '保留消息模板');
  expect(message.expression, 'event.data.selected !== 0', '保留条件公式');
  expect(message.stopPropagation, false, '保留布尔条件');
  expect(
    message.preventDefault,
    'event.data.selected === 1',
    '保留阻止默认行为的公式',
  );
  expect(message.ignoreError, true, '保留忽略错误的开关');
  expect(data.sibling, '不参与联动', '不写回其他字段');
  // 受控回显后保留配置，后续删除只会影响本字段。
  render();
  await wait();
  find('[aria-label="编辑动作：消息提醒"]');
  find('[aria-label="删除动作"]').click();
  await wait();
  find('.ant-popconfirm .ant-btn-primary').click();
  expect(data.cmpEvent.onEvent.pick.actions.length, 1, '删除动作');
  find('[aria-label="删除事件：选中地区"]').click();
  await wait();
  find('.ant-popconfirm .ant-btn-primary').click();
  expect(data.cmpEvent.onEvent, {}, '清空事件');
  render();
  await wait();
  expect(document.querySelector('.je-event-rule'), null, '清空后保持空面板');
  expect(savedRules, { pick: { actions: [] } }, '编辑不修改宿主原有规则');

  // 切换组件时，新数据中有事件就回显，缺少事件时不沿用上一份规则。
  data = { cmpEvent: { onEvent: savedRules }, sibling: '新数据' };
  render();
  await wait();
  find('[aria-label="添加动作：选中地区"]');
  data = { sibling: '其他组件' };
  render();
  await wait();
  expect(document.querySelector('.je-event-rule'), null, '新组件缺少事件表');
  // 从空面板新建事件，直接检查 onChange 的完整数据，确保没有写回上一组件的字段。
  find('.je-event-panel > button').click();
  await wait();
  clickText('.ant-dropdown-menu-item', '选中地区');
  await wait();
  expect(data.cmpEvent.onEvent, { pick: { actions: [] } }, '仅写入新建事件');
  expect(data.sibling, '其他组件', '新增事件保留当前组件的其他字段');
  ReactDOM.unmountComponentAtNode(root);
}

/** 验证自定义动作的参数回显、取消编辑及动作目录变更后的数据保留。 */
async function custom(EditorComponent, field) {
  // 模拟旧项目同时在字段和选项中残留已移除的配置。它们不能填充事件或禁止编辑。
  const legacy = { default: { pick: { actions: [] } }, readOnly: true };
  let data;
  /** 不重新挂载编辑器，模拟宿主动态更换组件特性动作和旧目录。 */
  function render(cmpActions) {
    ReactDOM.render(
      React.createElement(EditorComponent, {
        schemaData: { ...field, ...legacy },
        jsonData: data,
        options: {
          ...panelOptions,
          ...legacy,
          includeDefaultActions: false,
          cmpActions,
          eventActions: [{ type: 'legacy', label: '旧目录' }],
          actions: [{ type: 'old', label: '旧动作' }],
        },
        onChange: (next) => {
          data = next;
        },
      }),
      root,
    );
  }
  render(panelOptions.cmpActions);
  await wait(300);
  expect(document.querySelector('.je-event-rule'), null, '忽略旧的默认事件');
  expect(data, undefined, '挂载时不写入数据');
  find('.je-event-panel > button').click();
  await wait();
  clickText('.ant-dropdown-menu-item', '选中地区');
  await wait();
  expect(data, { pick: { actions: [] } }, '旧的只读配置不阻止新增事件');
  // 注册与撤销均应即时反映到已经挂载的编辑器，且注册项不替换组件特性动作。
  const dispose = EditorComponent.registerEventAction({
    type: 'notify',
    label: '发送通知',
  });
  await wait();
  find('[aria-label="添加动作：选中地区"]').click();
  expect(
    document.querySelectorAll('.je-action-groups button').length,
    2,
    '通用扩展和组件特性动作合并，忽略旧目录',
  );
  expect(
    [...document.querySelectorAll('.je-action-groups summary')].map(
      (el) => el.textContent,
    ),
    ['自定义动作', '组件特性动作'],
    '两个动作来源分组',
  );
  clickText('.je-action-groups button', '高亮销售卡片');
  type('[aria-label="目标组件"]', 'sales');
  find('.je-action-modal .ant-btn-primary').click();
  expect(
    find('.je-action-modal [role=alert]').textContent,
    '请填写高亮标题',
    '自定义必填项',
  );
  type('[aria-label="高亮标题"]', '${event.data.region}');
  find('[aria-label="开启高亮"]').click();
  find('.je-action-modal .ant-btn-primary').click();
  expect(
    data.pick.actions[0],
    {
      actionType: 'highlight',
      componentId: 'sales',
      args: { active: false, title: '${event.data.region}' },
      ignoreError: false,
    },
    '保存自定义动作',
  );
  find('[aria-label="编辑动作：高亮销售卡片"]').click();
  expect(
    find('[aria-label="开启高亮"]').getAttribute('aria-checked'),
    'false',
    '保留关闭状态',
  );
  type('[aria-label="高亮标题"]', '未提交的标题');
  find('.je-action-modal .ant-modal-close').click();
  expect(
    data.pick.actions[0].args,
    { active: false, title: '${event.data.region}' },
    '关闭弹窗保留配置',
  );
  render([]);
  await wait();
  find('[aria-label="添加动作：选中地区"]').click();
  expect(
    find('.je-action-groups button').textContent,
    '发送通知',
    '显式空数组不回退旧配置',
  );
  find('.je-action-modal .ant-modal-close').click();
  dispose();
  await wait();
  expect(
    find('[aria-label="添加动作：选中地区"]').disabled,
    true,
    '空动作列表禁止添加',
  );
  expect(
    find('[aria-label="编辑动作：highlight"]').disabled,
    true,
    '保留未登记动作',
  );
  expect(data.pick.actions.length, 1, '目录裁剪不更改已配置规则');
  ReactDOM.unmountComponentAtNode(root);
}

design()
  .then(async (field) => {
    await check(Editor, field);
    await check(BasicEditor, field);
    await custom(Editor, field);
    await custom(BasicEditor, field);
    document.body.dataset.verified = 'event-action';
  })
  .catch((error) => {
    document.body.dataset.failed = error.stack;
  });
