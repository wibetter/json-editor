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
// 此套件只验证交互和写回，跳过 jsdom 对每个 Ant Design 弹窗的全量 CSS 计算。
const textareaStyle = window.getComputedStyle(
  document.createElement('textarea'),
);
global.getComputedStyle = window.getComputedStyle = (element) =>
  element instanceof HTMLTextAreaElement ? textareaStyle : element.style;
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
  const flows = {
    ...base,
    cmpActions: [
      { type: 'condition', label: '条件分支' },
      { type: 'loop', label: '循环' },
      { type: 'toast', label: '提示' },
    ],
  };
  const choose = (label) => {
    const nodes = document.querySelectorAll('.je-action-groups button');
    click([...nodes].reverse().find((node) => node.textContent === label));
  };
  render(flows);
  add();
  input('分支 1 条件', 'ok');
  click(byLabel('添加分支 1动作'));
  choose('循环');
  input('循环数据', '${rows}');
  click(byLabel('添加循环体动作'));
  choose('提示');
  input('消息内容', '${item.title}');
  confirm();
  confirm();
  assert.equal(changes.length, 0);
  click(byLabel('复制分支 1'));
  click(byLabel('上移分支 2'));
  click(byLabel('删除分支 3'));
  confirm();
  assert.equal(changes.length, 1);
  const nested = changes.pop();
  const branches = nested.click.actions[0].branches;
  assert.equal(branches.length, 2);
  assert.deepEqual(branches[1], branches[0]);
  assert.equal(branches[0].actions[0].actions[0].args.msg, '${item.title}');
  render(flows, JSON.parse(JSON.stringify(nested)));
  click(byLabel('编辑动作：条件分支'));
  click(byLabel('编辑分支 1 动作 1'));
  click(byLabel('删除循环体 动作 1'));
  confirm();
  assert.match(document.querySelector('[role=alert]').textContent, /循环体/);
  cancel();
  cancel();
  render(flows, nested, true);
  assert.equal(byLabel('编辑动作：条件分支').disabled, true);
  assert.equal(changes.length, 0);
  const formula = {
    variables: [{ label: '数量', value: 'qty' }],
    functions: {
      AVG: {
        parameters: '值',
        evaluate: (...args) => args.reduce((a, b) => a + b) / args.length,
      },
    },
    filters: { raw: (v) => v },
    trialContext: { qty: 5 },
  };
  const trial = () => {
    click(byText('.je-formula-trial button', '展开试算'));
    click(byText('.je-formula-trial button', '运行'));
    assert.equal(
      document.querySelector('.je-formula-trial-result span').textContent,
      '4',
    );
    assert.ok(byLabel('查看值 qty'));
    assert.ok(byText('.je-formula-list button', 'AVG'));
    click(
      document.querySelector(
        '.je-formula-modal .ant-modal-footer .ant-btn-primary',
      ),
    );
  };
  render({ ...options, formula });
  add();
  choose('通知');
  input('消息内容', '值 ${AVG(qty,3) | raw}');
  click(byLabel('消息内容公式'));
  assert.equal(byLabel('公式源码').value, 'AVG(qty,3) | raw');
  trial();
  confirm();
  assert.equal(
    changes.pop().click.actions[0].args.msg,
    '值 ${AVG(qty,3) | raw}',
  );
  const InputFormula =
    require('../packages/json-editor/src/renderers/InputFormula').default;
  ReactDOM.render(
    React.createElement(InputFormula, {
      keyRoute: '',
      targetJsonSchema: { type: 'input-formula', title: '计算' },
      schemaStore: {},
      jsonStore: {
        options: { formula, cache: false },
        readField: () => 'AVG(qty,3)',
      },
      onChange: (value) => changes.push(value),
    }),
    root,
  );
  click(byLabel('编辑公式：计算'));
  trial();
  assert.deepEqual(changes, ['AVG(qty,3)']);
} finally {
  ReactDOM.unmountComponentAtNode(root);
  window.close();
}
