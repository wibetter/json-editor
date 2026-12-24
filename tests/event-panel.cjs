// 在同一文档中挂载真实的事件面板和 Ant Design 弹窗，覆盖选择、取消和提交的交互边界。
const assert = require('node:assert/strict');
const { JSDOM } = require('jsdom');
const dom = new JSDOM('<div id="root"></div>', {
  url: 'http://localhost/',
  pretendToBeVisual: true,
});
const { window } = dom;
for (const key of [
  'window',
  'document',
  'navigator',
  'HTMLElement',
  'HTMLInputElement',
  'HTMLTextAreaElement',
  'SVGElement',
  'Element',
  'Node',
  'ShadowRoot',
  'MutationObserver',
  'requestAnimationFrame',
  'cancelAnimationFrame',
  'getComputedStyle',
]) {
  Object.defineProperty(global, key, {
    configurable: true,
    value: window[key],
  });
}
window.matchMedia = () => ({
  matches: false,
  addListener() {},
  removeListener() {},
});
window.getComputedStyle = (element) => getComputedStyle(element);
require.extensions['.scss'] = () => {};
// React 16 在 Node 下改用计时器调度，避免浏览器专用的 MessageChannel 持有测试进程。
global.MessageChannel = undefined;
const React = require('react');
const ReactDOM = require('react-dom');
const { Simulate } = require('react-dom/test-utils');
const { ConfigProvider } = require('antd');
const { observer } = require('mobx-react');
const {
  ActionCatalog,
} = require('../packages/json-editor/src/customRenderers/EventAction/catalog');
const EventPanel = observer(
  require('../packages/json-editor/src/customRenderers/EventAction').default,
);
const root = document.getElementById('root');
const changes = [];
const click = (target) => {
  assert.ok(target, '找不到待点击的控件');
  target.click();
};
const byLabel = (label, scope = document) =>
  scope.querySelector('[aria-label="' + label + '"]');
const byText = (selector, text) =>
  Array.from(document.querySelectorAll(selector)).find(
    (node) => node.textContent.trim().replace(/\s/g, '') === text,
  );
const confirm = () =>
  click(
    [
      ...document.querySelectorAll(
        '.je-action-modal .ant-modal-footer .ant-btn-primary',
      ),
    ].pop(),
  );
const cancel = () =>
  click(
    [
      ...document.querySelectorAll(
        '.je-action-modal .ant-modal-footer button:first-child',
      ),
    ].pop(),
  );
const select = (label, text) => {
  Simulate.mouseDown(
    byLabel(label).closest('.ant-select').querySelector('.ant-select-selector'),
  );
  click(byText('.ant-select-item-option-content', text));
};
const base = {
  strictActions: true,
  events: [{ eventName: 'click', eventLabel: '点击' }],
};
const form = {
  id: 'form',
  label: '表单',
  actions: ['submit'],
  targetRows: [
    ['a', 0],
    ['a', '0'],
  ],
};
const strict = {
  ...base,
  cmpActions: [{ type: 'submit', label: '提交' }],
  components: [{ id: 'card', label: '卡片', actions: [] }, form],
};
const second = {
  ...base,
  cmpActions: [{ type: 'openlink', label: '打开链接' }],
};
const empty = { click: { actions: [] } };
function render(options, data = empty, readOnly = false) {
  ReactDOM.render(
    React.createElement(
      ConfigProvider,
      { theme: { token: { motion: false } } },
      ...[options, second].map((settings, i) =>
        React.createElement(EventPanel, {
          key: i,
          keyRoute: '',
          targetJsonSchema: { type: 'event-action', readOnly },
          schemaStore: {},
          jsonStore: { options: settings, readField: () => (i ? empty : data) },
          onChange: (value) => changes.push(value),
        }),
      ),
    ),
    root,
  );
}
function add(i = 0) {
  click(root.querySelectorAll('[aria-label="添加动作：点击"]')[i]);
}
function input(label, value) {
  const node = byLabel(label);
  assert.ok(node, label);
  node.value = value;
  Simulate.change(node);
}
function run() {
  render(strict);
  add();
  const remove = ActionCatalog.register({ type: 'globalOnly', label: '全局' });
  assert.equal(
    document.querySelector('.je-action-groups button').textContent,
    '提交',
  );
  assert.equal(document.querySelectorAll('.je-action-groups button').length, 1);
  select('目标组件', '表单·form');
  assert.equal(
    byText('.ant-select-item-option-content', '卡片·card'),
    undefined,
  );
  confirm();
  assert.match(
    document.querySelector('[role=alert]').textContent,
    /targetRows/,
  );
  select('目标行', '["a","0"]');
  render({ ...strict, components: [] });
  confirm();
  assert.match(
    document.querySelector('[role=alert]').textContent,
    /componentId/,
  );
  render(strict);
  confirm();
  assert.equal(changes.length, 1);
  const saved = changes.pop();
  assert.deepEqual(saved.click.actions[0].targetRows, ['a', '0']);
  render(strict, saved);
  click(byLabel('编辑动作：提交'));
  select('目标行', '["a",0]');
  cancel();
  assert.equal(changes.length, 0);
  assert.deepEqual(saved.click.actions[0].targetRows, ['a', '0']);
  add(1);
  remove();
  assert.equal(
    document.querySelector('.je-action-groups button').textContent,
    '打开链接',
  );
  cancel();
}
try {
  run();
  const options = {
    ...base,
    cmpActions: [
      { type: 'ajax', label: '请求' },
      { type: 'toast', label: '通知' },
    ],
  };
  render(options);
  add();
  input('接口地址', '/test');
  select('请求方法', 'POST');
  input('请求头', '{"token":"${auth}"}');
  input('请求数据', '{"items":[1,2]}');
  confirm();
  const request = changes.pop();
  assert.deepEqual(request.click.actions[0], {
    actionType: 'ajax',
    args: {
      api: {
        url: '/test',
        method: 'post',
        headers: { token: '${auth}' },
        data: { items: [1, 2] },
      },
    },
  });
  render(options, request);
  click(byLabel('编辑动作：请求'));
  assert.equal(byLabel('接口地址').value, '/test');
  input('接口地址', '/other');
  cancel();
  assert.equal(changes.length, 0);
  add();
  click(byText('.je-action-groups button', '通知'));
  input('消息内容', '收到');
  select('消息类型', '成功');
  confirm();
  assert.deepEqual(changes.pop().click.actions[1], {
    actionType: 'toast',
    args: { msg: '收到', msgType: 'success' },
  });
  add();
  render(options, request, true);
  assert.equal(document.querySelector('.je-action-modal'), null);
  assert.equal(byLabel('编辑动作：请求').disabled, true);
  assert.equal(byLabel('添加动作：点击').disabled, true);
  assert.equal(changes.length, 0);
} finally {
  ReactDOM.unmountComponentAtNode(root);
  window.close();
}
