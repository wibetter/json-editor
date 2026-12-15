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

/** 通过设计器的 JSON 输入设置默认事件，随后将同一个字段交给可视化面板。 */
async function design() {
  const initialRules = {
    pick: { actions: [{ actionType: 'show', componentId: 'sales' }] },
  };
  const field = {
    ...schemaRegistry.getDefaultSchema('event-action'),
    default: initialRules,
    events: [
      {
        eventName: 'pick',
        eventLabel: '选中地区',
        variables: [{ label: '地区', value: 'event.data.region' }],
      },
    ],
  };
  let schema = {
    type: 'object',
    properties: { onEvent: field },
    propertyOrder: ['onEvent'],
  };
  ReactDOM.render(
    React.createElement(SchemaEditor, {
      data: schema,
      onChange: (next) => {
        schema = next;
      },
    }),
    root,
  );
  find('.anticon-setting').click();
  const settings = find('.advance-config-model');
  // 默认事件只显示源码编辑器，已有规则应作为对象直接回显。
  expect(
    settings.querySelector('.je-event-panel'),
    null,
    '设计器不嵌套可视化事件面板',
  );
  const defaultField = find('[id$="-default"]', settings);
  const editor = find('.ace_editor', defaultField).env.editor;
  expect(JSON.parse(editor.getValue()), initialRules, '回显默认事件表');
  // 数组虽然可以被解析为 JSON，但不是事件表，应提示错误并保留先前的有效值。
  editor.setValue('[]');
  await wait(350);
  expect(
    find('.warning-text', defaultField).textContent,
    '请输入 JSON 对象',
    '默认事件类型校验',
  );
  expect(
    schema.properties.onEvent.default,
    initialRules,
    '无效输入不覆盖事件表',
  );
  editor.setValue('{}');
  await wait(350);
  expect(schema.properties.onEvent.default, {}, '清空默认事件');
  // 目录和事件表分别保存，新增动作定义时不应改写默认事件。
  const actions = [
    {
      type: 'highlight',
      label: '高亮销售卡片',
      group: '卡片',
      target: true,
      fields: [
        { name: 'active', label: '开启高亮', type: 'boolean', default: true },
        { name: 'title', label: '高亮标题', required: true },
      ],
    },
  ];
  find('[id$="-actions"] .ace_editor', settings).env.editor.setValue(
    JSON.stringify(actions),
  );
  await wait(350);
  expect(schema.properties.onEvent.actions, actions, '保存动作定义');
  editor.setValue('{"pick":{"actions":[]}}');
  await wait(350);
  expect(
    schema.properties.onEvent.default,
    { pick: { actions: [] } },
    '设计器写入默认事件',
  );
  expect(
    schema.properties.onEvent.actions,
    actions,
    '修改默认事件保留动作目录',
  );
  ReactDOM.unmountComponentAtNode(root);
  return schema.properties.onEvent;
}

/** 验证完整和按需入口的事件编辑、规则写回、只读状态及字段隔离。 */
async function check(EditorComponent, field) {
  const writes = [];
  const components = [
    { id: 'sales', label: '销售图', actions: ['highlight'] },
    { id: 'report', label: '报告', actions: [] },
  ];
  let data = { cmpEvent: { onEvent: field.default }, sibling: '不参与联动' };
  /** 模拟受控应用的回显和编辑中切换只读权限。 */
  function render(readOnly = false) {
    const cmpEvent = {
      type: 'object',
      properties: { onEvent: { ...field, readOnly } },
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
        options: { cache: false, eventComponents: components },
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
  find('[aria-label="编辑动作：消息提醒"]').click();
  render(true);
  await wait();
  expect(!!document.querySelector('.je-action-modal'), false, '只读关闭草稿');
  expect(find('.je-event-panel > button').disabled, true, '只读禁用新增');
  render();
  await wait();
  find('[aria-label="删除动作"]').click();
  await wait();
  find('.ant-popconfirm .ant-btn-primary').click();
  expect(data.cmpEvent.onEvent.pick.actions.length, 1, '删除动作');
  find('[aria-label="删除事件：选中地区"]').click();
  await wait();
  find('.ant-popconfirm .ant-btn-primary').click();
  expect(data.cmpEvent.onEvent, {}, '清空事件');
  ReactDOM.unmountComponentAtNode(root);
}

/** 验证自定义动作的参数回显、取消编辑及动作目录变更后的数据保留。 */
async function custom(EditorComponent, field) {
  let data = field.default;
  const options = {
    cache: false,
    eventActions: [{ type: 'notify', label: '发送通知' }],
  };
  /** 使用同一份业务数据替换目录，模拟不同权限下动作定义被裁剪。 */
  function render(actions, shared) {
    ReactDOM.render(
      React.createElement(EditorComponent, {
        schemaData: { ...field, includeDefaultActions: false, actions },
        jsonData: data,
        options: shared,
        onChange: (next) => {
          data = next;
        },
      }),
      root,
    );
  }
  render(field.actions, options);
  await wait(300);
  find('[aria-label="添加动作：选中地区"]').click();
  expect(
    document.querySelectorAll('.je-action-groups button').length,
    2,
    '实例和字段动作合并',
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
  render([], { cache: false });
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
