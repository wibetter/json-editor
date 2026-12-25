// 在 Node 中直接检查面板渲染的控件和事件回调，不依赖浏览器环境。
const assert = require('node:assert/strict');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
require.extensions['.scss'] = () => {};

const basePath = '../packages/json-editor/src/customRenderers/EventAction';
const EventPanel = require(basePath).default;
const RulePanel = require(basePath + '/RulePanel').default;
const ActionDialog = require(basePath + '/ActionDialog').default;
const FlowEditor = require(basePath + '/FlowEditor').default;
const { ParameterFields } = require(basePath + '/ParameterFields');
const { ActionCatalog } = require(basePath + '/catalog');
const { valueDraft } = require(basePath + '/parameters');
const InputFormula =
  require('../packages/json-editor/src/renderers/InputFormula').default;
const FormulaDialog =
  require('../packages/json-editor/src/renderers/InputFormula/FormulaDialog').default;

// 与 field-store.cjs 一样，同步应用类组件的状态更新，随后检查下一次渲染。
function instance({ type, props }) {
  const component = new type(props);
  component.setState = (patch) => {
    const next =
      typeof patch === 'function'
        ? patch(component.state, component.props)
        : patch;
    component.state = { ...component.state, ...next };
  };
  return component;
}

function* elements(tree) {
  for (const child of React.Children.toArray(tree)) {
    if (!React.isValidElement(child)) continue;
    yield child;
    yield* elements(child.props.children);
  }
}

function find(component, selector) {
  const node = [...elements(component.render())].find(({ type, props }) =>
    typeof selector === 'string'
      ? props['aria-label'] === selector
      : type === selector,
  );
  assert.ok(node, '未找到控件 ' + (selector.name || selector));
  return node;
}

const changes = [];
const base = {
  strictActions: true,
  events: [{ eventName: 'click', eventLabel: '点击' }],
};
function panel(options, data = { click: { actions: [] } }, readOnly = false) {
  const field = new EventPanel({
    keyRoute: '',
    targetJsonSchema: { type: 'event-action', readOnly },
    schemaStore: {},
    jsonStore: { options: { ...base, ...options }, readField: () => data },
    onChange: (value) => changes.push(value),
  });
  return instance(find(field, RulePanel));
}

function open(rule, label = '添加动作：点击') {
  const button = find(rule, label);
  assert.ok(!button.props.disabled);
  button.props.onClick();
  return instance(find(rule, ActionDialog));
}

// 两个实例使用不同目录。编辑中撤销权限后，确认仍须复核目标和行键。
{
  const settings = {
    cmpActions: [{ type: 'submit', label: '提交' }],
    components: [
      { id: 'card', label: '卡片', actions: [] },
      {
        id: 'form',
        label: '表单',
        actions: ['submit'],
        targetRows: [
          ['a', 0],
          ['a', '0'],
        ],
      },
    ],
  };
  const remove = ActionCatalog.register({ type: 'globalOnly', label: '全局' });
  const rule = panel(settings);
  const other = panel({
    cmpActions: [{ type: 'openlink', label: '打开链接' }],
  });
  const dialog = open(rule);
  assert.deepEqual([...rule.props.catalog.actions.keys()], ['submit']);
  assert.deepEqual(
    find(dialog, '目标组件').props.options.map((item) => item.value),
    ['form'],
  );
  find(dialog, '目标组件').props.onChange('form');
  dialog.render().props.onOk();
  assert.match(dialog.state.error, /targetRows/);
  find(dialog, '目标行').props.onChange('["a","0"]');
  dialog.props = {
    ...dialog.props,
    catalog: panel({ ...settings, components: [] }).props.catalog,
  };
  dialog.render().props.onOk();
  assert.match(dialog.state.error, /componentId/);
  assert.equal(changes.length, 0);
  dialog.props = { ...dialog.props, catalog: rule.props.catalog };
  dialog.render().props.onOk();
  const saved = changes.pop();
  const reopened = open(panel(settings, saved), '编辑动作：提交');
  assert.equal(find(reopened, '目标行').props.value, '["a","0"]');
  find(reopened, '目标行').props.onChange('["a",0]');
  reopened.render().props.onCancel();
  assert.deepEqual(saved.click.actions[0].targetRows, ['a', '0']);
  remove();
  assert.equal(open(other).state.option.type, 'openlink');
  assert.equal(changes.length, 0);
}

// 结构化参数经实际字段回调写入草稿，确认和取消分别验证。
const options = {
  cmpActions: [
    { type: 'ajax', label: '请求' },
    { type: 'toast', label: '通知' },
  ],
};
{
  const dialog = open(panel(options));
  const api = {
    url: '/test',
    method: 'post',
    headers: { token: '${auth}' },
    data: { items: [1, 2] },
  };
  const fields = find(dialog, ParameterFields);
  assert.match(renderToStaticMarkup(fields), /接口地址/);
  fields.props.onChange('api', valueDraft(api));
  dialog.render().props.onOk();
  const saved = changes.pop();
  assert.deepEqual(saved.click.actions[0], {
    actionType: 'ajax',
    args: { api },
  });
  const reopened = open(panel(options, saved), '编辑动作：请求');
  const params = find(reopened, ParameterFields).props;
  assert.equal(params.values.api.children.url.source, '/test');
  params.onChange('api', valueDraft({ url: '/other' }));
  reopened.render().props.onCancel();
  assert.equal(changes.length, 0);
  const notify = open(panel(options, saved));
  notify.selectAction(notify.props.catalog.actions.get('toast'));
  const edit = find(notify, ParameterFields).props.onChange;
  edit('msg', valueDraft('收到'));
  edit('msgType', valueDraft('success'));
  notify.render().props.onOk();
  assert.deepEqual(changes.pop().click.actions[1], {
    actionType: 'toast',
    args: { msg: '收到', msgType: 'success' },
  });
  const locked = panel(options, saved, true);
  assert.equal(find(locked, '编辑动作：请求').props.disabled, true);
  assert.equal(find(locked, '添加动作：点击').props.disabled, true);
}

// 分支内部的修改停留在外层草稿，完整确认只写回一次。
{
  const flows = {
    cmpActions: [
      { type: 'condition', label: '条件分支' },
      { type: 'loop', label: '循环' },
      { type: 'toast', label: '提示' },
    ],
  };
  const dialog = open(panel(flows));
  const branch = {
    expression: 'ok',
    actions: [
      {
        actionType: 'loop',
        args: { items: '${rows}' },
        actions: [{ actionType: 'toast', args: { msg: '${item.title}' } }],
      },
    ],
  };
  const flow = find(dialog, FlowEditor);
  const markup = renderToStaticMarkup(flow);
  for (const control of ['复制分支 1', '上移分支 2', '删除分支 2'])
    assert.ok(markup.includes(control));
  flow.props.onChange({ branches: [branch] });
  assert.equal(changes.length, 0);
  dialog.render().props.onOk();
  assert.equal(changes.length, 1);
  const nested = JSON.parse(JSON.stringify(changes.pop()));
  const reopened = open(panel(flows, nested), '编辑动作：条件分支');
  const editor = find(reopened, FlowEditor);
  assert.deepEqual(editor.props.draft.branches, [branch]);
  editor.props.onChange({
    branches: [{ actions: [{ ...branch.actions[0], actions: [] }] }],
  });
  reopened.render().props.onOk();
  assert.match(reopened.state.error, /循环体/);
  reopened.render().props.onCancel();
  assert.equal(
    find(panel(flows, nested, true), '编辑动作：条件分支').props.disabled,
    true,
  );
  assert.equal(changes.length, 0);
}

// 参数模板和普通公式共用同一个函数及试算上下文。
{
  const formula = {
    variables: [{ label: '数量', value: 'qty' }],
    functions: { AVG: { parameters: '值', evaluate: (a, b) => (a + b) / 2 } },
    filters: { raw: (v) => v },
    trialContext: { qty: 5 },
  };
  function trial(parent) {
    const dialog = instance(find(parent, FormulaDialog));
    assert.ok(dialog.props.rows.some((row) => row.value === 'qty'));
    dialog.toggleTrial();
    dialog.runTrial();
    assert.equal(dialog.state.result.text, '4');
    dialog.render().props.onOk();
  }
  const dialog = open(panel({ cmpActions: [options.cmpActions[1]], formula }));
  const fields = find(dialog, ParameterFields).props;
  const message = '值 ${AVG(qty,3) | raw}';
  fields.onChange('msg', valueDraft(message));
  const ValueInput = require(basePath + '/ValueInput').default;
  const input = instance(
    React.createElement(ValueInput, {
      label: '消息内容',
      value: valueDraft(message),
      formulaOptions: fields.formulaOptions,
      variables: fields.variables,
      eventName: fields.eventName,
      onChange: (value) => fields.onChange('msg', value),
    }),
  );
  find(input, '消息内容公式').props.onClick();
  trial(input);
  dialog.render().props.onOk();
  assert.equal(changes.pop().click.actions[0].args.msg, message);
  const field = instance(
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
  );
  find(field, '编辑公式：计算').props.onClick();
  trial(field);
  assert.deepEqual(changes, ['AVG(qty,3)']);
}
