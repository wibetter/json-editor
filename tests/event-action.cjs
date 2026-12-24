const assert = require('node:assert/strict');
const {
  ActionCatalog,
} = require('../packages/json-editor/src/customRenderers/EventAction/catalog');
const {
  ActionDraft,
} = require('../packages/json-editor/src/customRenderers/EventAction/draft');

const targets = [
  { id: 'chart', label: '图表', actions: ['filter'] },
  { id: 'other', label: '卡片' },
  { id: 'empty', label: '无扩展动作', actions: [] },
];
assert.equal(new ActionCatalog({ components: targets }).actions.has('filter'), false);
const catalog = new ActionCatalog({
  components: targets,
  cmpActions: [{ type: 'filter', label: '筛选', target: true, params: true }],
});
const set = catalog.actions.get('setValue');
const filter = catalog.actions.get('filter');
const url = catalog.actions.get('url');
// 显式声明扩展动作、省略清单、空清单三种目标都要能选中并成功提交八种通用动作。
for (const type of [
  'setValue',
  'reload',
  'show',
  'hidden',
  'enabled',
  'disabled',
  'reset',
  'submit',
]) {
  const option = catalog.actions.get(type);
  for (const target of targets) {
    assert.equal(
      catalog.supports(target, option),
      true,
      type + ' / ' + target.id,
    );
    const form = ActionDraft.open(option);
    form.componentId = target.id;
    if (type === 'setValue') form.values.value = ActionDraft.value(0);
    assert.equal(
      ActionDraft.submit(form, option, catalog).componentId,
      target.id,
    );
  }
}
// 通用能力不能污染原始目录，也不能让受限的弹窗动作和专有动作越过筛选。
assert.deepEqual(targets[0].actions, ['filter']);
assert.deepEqual(targets[2].actions, []);
assert.equal(catalog.supports(targets[0], filter), true);
assert.equal(catalog.supports(targets[1], filter), true);
assert.equal(catalog.supports(targets[2], filter), false);
assert.equal(
  catalog.supports(targets[0], catalog.actions.get('dialog')),
  false,
);
assert.equal(
  catalog.supports(targets[2], catalog.actions.get('closeDialog')),
  false,
);
assert.throws(
  () =>
    new ActionCatalog({
      events: [{ eventName: '__proto__', eventLabel: 'bad' }],
    }),
);
assert.throws(
  () => new ActionCatalog({ components: [...targets, targets[0]] }),
  /重复/,
);
assert.throws(
  () => ActionDraft.submit(ActionDraft.open(set), set, catalog),
  /目标组件/,
);
assert.throws(
  () => ActionDraft.submit(ActionDraft.open(url), url, catalog),
  /页面地址/,
);
// 实例目录只读取 components 和 cmpActions，保留目标组件自身的 actions。
const shared = {
  components: targets,
  cmpActions: [
    {
      type: 'filter',
      label: '筛选',
      group: '图表',
      target: true,
      params: true,
      fields: [
        { name: 'region', label: '地区', required: true },
        { name: 'limit', label: '数量', type: 'value', default: 0 },
        { name: 'active', label: '启用', type: 'boolean', default: true },
      ],
    },
  ],
};
const custom = new ActionCatalog({
  ...shared,
  includeDefaultActions: false,
  cmpActions: [
    { ...shared.cmpActions[0], label: '筛选地区' },
    { type: 'log', label: '记录' },
  ],
});
assert.deepEqual([...custom.actions.keys()], ['filter', 'log']);
assert.equal(custom.supports(targets[0], custom.actions.get('filter')), true);
assert.equal(custom.supports(targets[2], custom.actions.get('filter')), false);
assert.equal(custom.groups('FILTER').get('图表')[0].label, '筛选地区');
assert.equal(custom.groups('记录').get('组件特性动作')[0].type, 'log');
assert.equal(new ActionCatalog(shared).actions.get('filter').label, '筛选');
const removedOptions = new ActionCatalog({
  includeDefaultActions: false,
  eventComponents: targets,
  eventActions: shared.cmpActions,
  actions: shared.cmpActions,
});
assert.deepEqual(removedOptions.components, []);
assert.equal(removedOptions.actions.size, 0);
assert.equal(
  new ActionCatalog({
    ...shared,
    includeDefaultActions: false,
    cmpActions: [],
    actions: shared.cmpActions,
  }).actions.size,
  0,
);
assert.deepEqual(
  new ActionCatalog({ ...shared, components: [], events: [] }).components,
  [],
);
assert.deepEqual(new ActionCatalog({ events: [] }).events, []);
assert.throws(() => new ActionCatalog({ variables: 'context' }), /变量/);
assert.equal(catalog.groups('filter').get('组件特性动作')[0].type, 'filter');

// 通用扩展可在挂载后注册。清理函数只移除本次注册，且内置动作和实例定义均保持独立。
const { autorun } = require('mobx');
const states = [];
const stop = autorun(() =>
  states.push(new ActionCatalog().actions.has('locate')),
);
const locate = {
  type: 'locate',
  label: '定位',
  target: true,
  fields: [{ name: 'id', label: '标识' }],
};
const remove = ActionCatalog.register(locate);
locate.fields[0].label = '修改原始配置';
const extended = new ActionCatalog({ components: targets });
const registered = extended.groups('定位').get('自定义动作')[0];
assert.equal(registered.fields[0].label, '标识');
assert.equal(extended.supports(targets[2], registered), true);
assert.throws(() => ActionCatalog.register(locate), /已注册/);
assert.throws(() => ActionCatalog.register(set), /已注册/);
assert.throws(
  () =>
    ActionCatalog.register({ type: 'invalid', label: '测试', fields: [{}] }),
  /参数/,
);
assert.equal(
  new ActionCatalog({
    cmpActions: [{ type: 'locate', label: '位置' }],
  }).actions.get('locate').label,
  '位置',
);
assert.equal(new ActionCatalog().actions.get('locate').label, '定位');
remove();
const removeAgain = ActionCatalog.register(locate);
remove();
assert.equal(new ActionCatalog().actions.has('locate'), true);
removeAgain();
stop();
assert.deepEqual(states, [false, true, false, true, false]);
assert.equal(
  new ActionCatalog({ includeDefaultActions: false, components: targets })
    .actions.size,
  0,
);
assert.equal(
  new ActionCatalog({
    cmpActions: [{ type: 'setValue', label: '赋值' }],
  }).actions.get('setValue').fields[0].name,
  'value',
);
assert.equal(set.label, '更新组件数据');
// 关闭默认列表后按需选回一个内置动作，不必重复声明目标、参数和校验规则。
const selected = new ActionCatalog({
  includeDefaultActions: false,
  cmpActions: [{ type: 'setValue', label: '更新销售卡片' }],
});
assert.deepEqual([...selected.actions.keys()], ['setValue']);
assert.equal(
  selected.supports(targets[2], selected.actions.get('setValue')),
  true,
);
assert.deepEqual(selected.actions.get('setValue'), {
  ...set,
  label: '更新销售卡片',
});
assert.throws(
  () => new ActionCatalog({ includeDefaultActions: 'false' }),
  /布尔值/,
);
assert.throws(
  () =>
    new ActionCatalog({
      cmpActions: [...shared.cmpActions, ...shared.cmpActions],
    }),
  /重复动作/,
);
assert.throws(
  () =>
    new ActionCatalog({
      cmpActions: [
        {
          type: 'a',
          label: 'A',
          fields: [{ name: 'params', label: '冲突' }],
          params: true,
        },
      ],
    }),
  /冲突/,
);
assert.throws(
  () =>
    new ActionCatalog({
      cmpActions: [
        {
          type: 'a',
          label: 'A',
          fields: [{ name: 'constructor', label: '非法' }],
        },
      ],
    }),
  /参数须/,
);
assert.throws(
  () =>
    new ActionCatalog({
      cmpActions: [
        {
          type: 'a',
          label: 'A',
          fields: [{ name: 'x', label: 'X', type: 'invalid' }],
        },
      ],
    }),
  /无效/,
);
// 表单元数据不会写入动作配置。动态行与固定输入分开保存，布尔 false、数值 0 能完整回显。
const configured = custom.actions.get('filter');
const data = ActionDraft.open(configured);
data.componentId = 'chart';
assert.throws(() => ActionDraft.submit(data, configured, custom), /地区/);
data.values.region = ActionDraft.value('${event.data.region}');
data.values.active = ActionDraft.value(false);
data.rows.push({ name: 'order', ...ActionDraft.value('desc') });
const action = ActionDraft.submit(data, configured, custom);
assert.deepEqual(action, {
  actionType: 'filter',
  componentId: 'chart',
  args: {
    region: '${event.data.region}',
    active: false,
    params: { order: 'desc' },
  },
});
assert.deepEqual(ActionDraft.open(configured, action), data);
assert.deepEqual(
  ActionDraft.submit(
    ActionDraft.open(custom.actions.get('log')),
    custom.actions.get('log'),
    custom,
    action,
  ),
  { actionType: 'log' },
);
// 从链接表单往返一次，校验参数对象、布尔类型及删除参数时的行为。
const link = {
  actionType: 'url',
  args: {
    url: '/report',
    blank: false,
    params: { id: '${event.data.id}', enabled: false },
  },
  ignoreError: false,
};
const linkDraft = ActionDraft.open(url, link);
assert.deepEqual(ActionDraft.submit(linkDraft, url, catalog, link), link);
linkDraft.rows = [];
assert.deepEqual(ActionDraft.submit(linkDraft, url, catalog, link).args, {
  url: '/report',
  blank: false,
});
assert.equal(link.args.params.enabled, false);
const draft = ActionDraft.open(filter);
draft.componentId = 'chart';
draft.rows.push(
  { name: 'amount', ...ActionDraft.value(0) },
  { name: 'active', ...ActionDraft.value(false) },
);
draft.outputVar = 'result';
const saved = ActionDraft.submit(draft, filter, catalog);
assert.deepEqual(saved.args, { amount: 0, active: false });
assert.deepEqual(
  ActionDraft.submit(ActionDraft.open(filter, saved), filter, catalog, saved),
  saved,
);
assert.throws(
  () => ActionDraft.submit({ ...draft, componentId: 'empty' }, filter, catalog),
  /不支持/,
);
assert.throws(() =>
  ActionDraft.submit({ ...draft, expression: 'x + ' }, filter, catalog),
);
assert.throws(() =>
  ActionDraft.submit({ ...draft, outputVar: '__proto__' }, filter, catalog),
);
draft.rows[1].name = 'amount';
assert.throws(() => ActionDraft.submit(draft, filter, catalog), /重复/);

// 在表单提交边界验证嵌套模板。保存、序列化和回显均须保留原始公式和 JSON 类型。
const valueDraft = ActionDraft.open(set);
valueDraft.componentId = 'chart';
const nested = [
  {
    label: '${event.data.region} · ${event.data.total}',
    // 字符串与注释中的右花括号不应提前结束公式，后续占位符也要独立校验。
    detail: '${CONCATENATE(event.data.region, "}")} · ${ROUND(event.data.total /* } */, 2)}',
    count: 0,
    active: false,
  },
];
valueDraft.values.value = ActionDraft.value(nested);
valueDraft.expression = 'event.data.total > 0';
valueDraft.stopPropagation = 'false';
const valueAction = ActionDraft.submit(valueDraft, set, catalog);
assert.deepEqual(valueAction.args.value, nested);
assert.equal(valueAction.expression, 'event.data.total > 0');
assert.equal(valueAction.stopPropagation, false);
assert.deepEqual(
  ActionDraft.open(set, JSON.parse(JSON.stringify(valueAction))),
  valueDraft,
);

// 检查后续占位符和嵌套参数键，已经提交的动作不应受到草稿修改影响。
valueDraft.values.value = ActionDraft.value([
  '${event.data.id} ${event.data.name',
]);
assert.throws(
  () => ActionDraft.submit(valueDraft, set, catalog),
  /缺少右花括号/,
);
valueDraft.values.value = ActionDraft.value({
  label: '${"}"} ${x + }',
});
assert.throws(() => ActionDraft.submit(valueDraft, set, catalog));
valueDraft.values.value = ActionDraft.value(JSON.parse('[{"__proto__": 1}]'));
assert.throws(() => ActionDraft.submit(valueDraft, set, catalog), /无效参数名/);
assert.deepEqual(valueAction.args.value, nested);

const emptyCatalog = new ActionCatalog({components:[],cmpActions:[],eventComponents:[{id:'old'}],eventActions:[{type:'legacy',label:'旧动作'}],actions:[{type:'legacy',label:'旧动作'}]});
assert.equal(emptyCatalog.components.length,0);
assert.equal(emptyCatalog.actions.has('legacy'),false);

const { lockedPath } = require('../packages/json-editor/src/utils/readOnly');
const legacyField = { type: 'event-action', readOnly: true };
const component = { type: 'object', properties: { handlers: legacyField } };
assert.equal(lockedPath(legacyField, []), true);
assert.equal(lockedPath(component, ['handlers']), true);
assert.equal(lockedPath({ ...component, readOnly: true }, ['handlers']), true);

// 严格实例仅接收本地目录与显式能力。旧的动作对象不能越过最新的权限检查。
{
  const unregister = ActionCatalog.register({
    type: 'globalOnly',
    label: '全局',
    target: true,
  });
  const form = {
    id: 'form',
    label: '表单',
    actions: ['submit'],
    targetRows: [
      ['a', 0],
      ['a', '0'],
    ],
  };
  const settings = {
    strictActions: true,
    cmpActions: [
      { type: 'submit', label: '提交' },
      { type: 'openlink', label: '链接' },
    ],
    components: [...targets, form],
  };
  const strict = new ActionCatalog(settings);
  assert.deepEqual([...strict.actions.keys()], ['submit', 'openlink']);
  assert.equal(
    new ActionCatalog({ includeDefaultActions: false }).actions.size,
    0,
  );
  assert.equal(new ActionCatalog().actions.has('globalOnly'), true);
  const option = strict.actions.get('submit');
  const draft = ActionDraft.open(option);
  for (const target of targets) {
    assert.equal(strict.supports(target, option), false);
    draft.componentId = target.id;
    assert.throws(
      () => ActionDraft.submit(draft, option, strict),
      /componentId/,
    );
  }
  draft.componentId = 'form';
  assert.throws(() => ActionDraft.submit(draft, option, strict), /targetRows/);
  const same = new ActionCatalog({ ...settings, currentRows: ['a', 0] });
  assert.equal('targetRows' in ActionDraft.submit(draft, option, same), false);
  draft.targetRows = ['a', '0'];
  const saved = ActionDraft.submit(draft, option, same);
  assert.deepEqual(ActionDraft.open(option, saved).targetRows, ['a', '0']);
  draft.targetRows[1] = 0;
  assert.deepEqual(saved.targetRows, ['a', '0']);
  for (const change of [
    { components: [] },
    { components: [{ ...form, actions: [] }] },
    { cmpActions: [] },
    { components: [{ ...form, targetRows: [['a', 0]] }] },
  ]) {
    assert.throws(
      () =>
        ActionDraft.submit(
          ActionDraft.open(option, saved),
          option,
          new ActionCatalog({ ...settings, ...change }),
          saved,
        ),
      /componentId|actionType|targetRows/,
    );
  }
  assert.throws(
    () => new ActionCatalog({ components: [{ ...form, targetRows: [[]] }] }),
    /行键/,
  );
  unregister();
}

// 未指定、显式默认值、空字符串和删除是四种独立的编辑意图。
{
  const toast = catalog.actions.get('toast');
  const draft = ActionDraft.open(toast);
  draft.values.msg = ActionDraft.value('ok');
  assert.deepEqual(ActionDraft.submit(draft, toast, catalog), {
    actionType: 'toast',
    args: { msg: 'ok' },
  });
  draft.values.msgType = ActionDraft.value('info');
  draft.ignoreError = false;
  assert.deepEqual(ActionDraft.submit(draft, toast, catalog), {
    actionType: 'toast',
    args: { msg: 'ok', msgType: 'info' },
    ignoreError: false,
  });
  const schemaData = {
    type: 'object',
    properties: {
      enabled: { type: 'switch', default: false },
      label: { type: 'input', default: 'a' },
      list: {
        type: 'array',
        onShow: 'enabled',
        isRequired: true,
        items: {
          type: 'object',
          properties: { count: { type: 'number', isRequired: true } },
        },
      },
    },
  };
  const custom = new ActionCatalog({
    cmpActions: [{ type: 'post', label: '发送', schemaData }],
  });
  const post = custom.actions.get('post');
  const before = {
    actionType: 'post',
    args: { label: 'x', extra: { template: '${event.data.x}' } },
    expression: ' true ',
    preventDefault: 'false',
    custom: 1,
  };
  const edit = ActionDraft.open(post, before);
  const save = () => ActionDraft.submit(edit, post, custom, before);
  assert.deepEqual(save(), before);
  edit.values.label = ActionDraft.value('');
  assert.deepEqual(save(), { ...before, args: { ...before.args, label: '' } });
  edit.values.label = ActionDraft.open(post).values.label;
  assert.deepEqual(save().args, { extra: before.args.extra });
  edit.values.enabled = ActionDraft.value(true);
  assert.throws(save, /args.list/);
  edit.values.list = ActionDraft.value([{}]);
  assert.throws(save, /args.list\[0\].count/);
  edit.values.list = ActionDraft.value([{ count: 0, extra: false }]);
  const next = save();
  assert.deepEqual(
    ActionDraft.submit(ActionDraft.open(post, next), post, custom, next),
    next,
  );
  assert.equal(before.args.label, 'x');
  const ajax = catalog.actions.get('ajax');
  for (const api of [
    '/legacy',
    { url: '/upper', method: 'POST' },
    {
      url: '/v1',
      method: 'post',
      headers: { token: '${auth}' },
      data: { ok: false },
      extra: 123,
    },
  ]) {
    const old = { actionType: 'ajax', args: { api, params: {}, more: true } };
    assert.deepEqual(
      ActionDraft.submit(ActionDraft.open(ajax, old), ajax, catalog, old),
      old,
    );
  }
}

// 分支有各自的顺序作用域。内层循环变量、分支输出和跳出动作不能越界。
{
  const {
    validateSequence,
  } = require('../packages/json-editor/src/customRenderers/EventAction/flow');
  const flow = new ActionCatalog({
    cmpActions: [{ type: 'fork', label: '准备', flow: 'parallel' }],
    components: [{ id: 'rows', label: '表单', targetRows: [['a', 3]] }],
  });
  const message = (msg) => ({ actionType: 'toast', args: { msg } });
  const body = {
    actionType: 'loop',
    args: { items: '${event.data.result}', itemVar: 'entry' },
    actions: [
      message('${entry.name} · ${index}'),
      { actionType: 'break', expression: 'entry.done' },
      {
        actionType: 'submit',
        componentId: 'rows',
        targetRows: ['a', 3],
        custom: { keep: true },
      },
    ],
  };
  const first = {
    actionType: 'condition',
    branches: [
      { expression: 'event.data.result.length > 0', actions: [body], extra: 0 },
      { actions: [message('无明细')] },
    ],
  };
  const fork = {
    actionType: 'fork',
    branches: [
      {
        actions: [
          { ...message('A'), outputVar: 'inner' },
          message('${event.data.inner}'),
        ],
      },
      { actions: [message('B')] },
    ],
  };
  const query = {
    actionType: 'ajax',
    args: { api: { url: '/api' } },
    outputVar: 'result',
  };
  const tree = [query, first, fork];
  validateSequence(tree, flow);
  const option = flow.actions.get('condition');
  const draft = ActionDraft.open(option, first);
  const saved = ActionDraft.submit(draft, option, flow, first, {
    previous: [query],
  });
  assert.deepEqual(JSON.parse(JSON.stringify(saved)), first);
  draft.branches[0].actions[0].actions.splice(0, 1);
  assert.equal(first.branches[0].actions[0].actions.length, 3);
  assert.deepEqual(saved, first);
  assert.throws(
    () => validateSequence([first, query], flow),
    /branches\[0\].expression.*result/,
  );
  assert.throws(
    () => validateSequence([first], flow, { original: tree }),
    /result/,
  );
  assert.throws(
    () => validateSequence([...tree, message('${entry.name}')], flow),
    /args.msg.*entry/,
  );
  assert.throws(
    () => validateSequence([...tree, message('${event.data.inner}')], flow),
    /args.msg.*inner/,
  );
  assert.throws(
    () => validateSequence([{ actionType: 'continue' }], flow),
    /循环体/,
  );
  assert.throws(
    () =>
      validateSequence(
        [
          {
            ...body,
            actions: [
              { ...fork, branches: [{ actions: [{ actionType: 'break' }] }] },
            ],
          },
        ],
        flow,
      ),
    /循环体/,
  );
  fork.branches[1].actions[0] = message('${event["data"]["inner"]}');
  assert.throws(
    () => validateSequence(tree, flow),
    /branches\[1\].actions\[0\].args.msg.*inner/,
  );
  fork.branches[1].actions[0] = message('${"event.data.inner"}');
  validateSequence(tree, flow);
  body.actions[2].targetRows = ['a', 4];
  assert.throws(
    () => validateSequence(tree, flow),
    /branches\[0\].actions\[0\].actions\[2\].targetRows/,
  );
}

// 递归参数、条件和嵌套动作均经过同一实例的公式扩展，保存不执行试算。
{
  const modes = new Set();
  let evaluated = 0;
  const formula = {
    functions: {
      AVG: {
        evaluate: () => {
          evaluated++;
          return 2;
        },
      },
      ARRAYMAP: { allowArrow: true, evaluate: (list, fn) => list.map(fn) },
    },
    filters: { raw: (v) => v },
    compile: (source, { mode, compileDefault }) => {
      modes.add(mode);
      return compileDefault(source);
    },
    validateTemplate: (text) => {
      if (text.includes('禁用'))
        throw Object.assign(Error('禁用模板'), {
          offset: text.indexOf('禁用'),
        });
    },
  };
  const catalog = new ActionCatalog({ formula });
  const option = catalog.actions.get('parallel');
  const action = {
    actionType: 'parallel',
    branches: [
      {
        actions: [
          {
            actionType: 'toast',
            args: {
              msg: '${AVG(1,2,3)}',
              extra: [
                { items: '${ARRAYMAP(rows, x => x * 2)}', html: '${a | raw}' },
              ],
            },
            expression: 'AVG(1,2,3) > 0',
            stopPropagation: 'AVG(1,2) > 1',
            preventDefault: 'AVG(4,5) < 9',
          },
        ],
      },
    ],
  };
  const save = () =>
    ActionDraft.submit(
      ActionDraft.open(option, action),
      option,
      catalog,
      action,
    );
  assert.deepEqual(save(), action);
  assert.deepEqual([...modes], ['template', 'expression']);
  assert.equal(evaluated, 0);
  const nested = action.branches[0].actions[0];
  for (const key of ['expression', 'stopPropagation', 'preventDefault']) {
    const original = nested[key];
    nested[key] = 'ok && BAD()';
    assert.throws(
      save,
      (error) =>
        error.path === 'actions[0].branches[0].actions[0].' + key &&
        error.offset === 6,
    );
    nested[key] = original;
  }
  for (const text of ['行一\n ${BAD()}', '行一\n ${x} 禁用']) {
    nested.args.extra[0].html = text;
    assert.throws(
      save,
      (error) =>
        error.path === 'actions[0].branches[0].actions[0].args.extra[0].html' &&
        error.offset === text.search(/BAD|禁用/) &&
        /第 2 行/.test(error.message),
    );
  }
}
