// 直接验证字段渲染和数据协议，避免浏览器外观变化掩盖类型或隐私回归。
const assert = require('node:assert/strict');

// 同一渲染器可被多个类型复用，嵌套编辑器只读取最近的 Store，离开后恢复外层实例。
{
  const { PureComponent, createElement: h } = require('react');
  const { renderToStaticMarkup } = require('react-dom/server');
  const RootStore = require('../packages/json-editor/src/store').default;
  const { EditorStoreContext } = require('../packages/json-editor/src/store/context');
  const withStore = require('../packages/json-editor/src/core/withStore').default;
  const outer = new RootStore();
  const inner = new RootStore();
  const { setPageScreen } = outer.JSONSchemaStore;
  setPageScreen(true);
  outer.JSONEditorStore.initEditorKey('outer');
  inner.JSONEditorStore.initEditorKey('inner');
  class Field extends PureComponent {
    render() {
      const { jsonStore, schemaStore } = this.props;
      return h('span', null, jsonStore.editorKey, '/', schemaStore.pageScreen);
    }
  }
  const First = withStore(Field);
  const Second = withStore(Field);
  const { Provider } = EditorStoreContext;
  const view = h(Provider, { value: outer },
    h(First),
    h(Provider, { value: inner }, h(Second)),
    h(Second),
  );
  assert.equal(renderToStaticMarkup(view),
    '<span>outer/wideScreen</span><span>inner/mobileScreen</span><span>outer/wideScreen</span>',
  );
}

// 样式声明按区域生效。选择器分组、嵌套和条件分支都需要保留原来的字段作用域。
{
  const { buildStyle } = require('../packages/json-editor/src/utils');
  const { applyStyleRules, childSelectors } = require('../packages/json-editor/src/utils/fieldStyles');
  const { parseCustomCss } = require('../packages/json-editor/src/utils/customCss');
  assert.deepEqual(buildStyle({ 'font-size': '14px', '--tone': '#fff', marginTop: 2 }), {
    fontSize: '14px', '--tone': '#fff', marginTop: 2,
  });
  const base = '[data-je-field="2"] > .content-item';
  assert.deepEqual(childSelectors(base, 'root, &:hover, :is(input, textarea), > .extra'), [
    base, base + ':hover', base + ' :is(input, textarea)', base + ' > .extra',
  ]);
  assert.deepEqual(childSelectors(base, '& + .other, ~ div, .x {} body'), []);
  const source = parseCustomCss(`
    root { --tone: #2451aa; }
    input, textarea { &:focus { border-color: var(--tone) !important; } }
    @media (min-width: 600px) { padding: 8px; }
    @font-face { font-family: global; }
  `);
  assert.deepEqual(buildStyle(source), {});
  const output = [];
  function sheet(parent = '') {
    return {
      cssRules: [],
      insertRule(text, index) {
        const rule = parent + text.slice(0, -2);
        const style = { setProperty: (...args) => output.push([rule, ...args]) };
        this.cssRules.push({ ...sheet(rule + ' '), style });
        return index;
      },
    };
  }
  applyStyleRules(sheet(), base, source);
  assert.deepEqual(output, [
    [base, '--tone', '#2451aa', ''],
    [base + ' input:focus', 'border-color', 'var(--tone)', 'important'],
    [base + ' textarea:focus', 'border-color', 'var(--tone)', 'important'],
    ['@media (min-width: 600px) ' + base, 'padding', '8px', ''],
  ]);
}
const {
  assemble,
  preview,
  conflicts,
} = require('../packages/json-editor/src/renderers/Api/request');

// 请求预览不得泄漏嵌套值。只改缓存时不能重建参数或丢掉业务属性。
{
  const original = {
    url: 'https://user:hidden@example.org/api?q=hidden',
    headers: { Authorization: 'hidden' },
    data: { list: [{ token: 'hidden' }], limit: 2, flag: false, code: '2' },
    custom: 1,
  };
  const next = assemble(
    original,
    { cache: true, cacheTime: 0 },
    new Set(['cacheTime']),
  );
  assert.deepEqual(next, { ...original, cache: 0 });
  assert.doesNotMatch(preview(next), /hidden/);
  const rows = [{ key: 'Accept' }, { key: 'accept' }, { key: ' Accept ' }];
  assert.deepEqual([...conflicts(rows, true)], [0, 1, 2]);
  assert.deepEqual([...conflicts(rows)], [0, 2]);
}

// 多行中文公式的解析错误应定位到原文中的星号。快照中行内同名值优先。
{
  const {
    compileExpression,
    trialSnapshot,
  } = require('../packages/json-editor/src/formula');
  const source = '单价字段 +\n  * 7';
  assert.throws(
    () => compileExpression(source),
    (error) => error.offset === source.indexOf('*'),
  );
  const snapshot = trialSnapshot(
    { readField: (path) => (path ? { price: 8, count: 7 } : { price: 100 }) },
    'rows-0-total',
  );
  assert.equal(snapshot.sources.price, '当前行');
  assert.equal(
    compileExpression('price * count')(JSON.parse(snapshot.text)),
    56,
  );
}

// 格式化只重排空白。重复键、长整数、指数和转义不经 JSON.stringify；折叠忽略字符串中的括号。
{
  const {
    indentJson,
    parseDraft,
    foldRanges,
  } = require('../packages/json-editor/src/components/JsonView/jsonTools');
  const raw = String.raw`{"a":9007199254740993123,"a":[1.00e+4,{"x":"\u0041}"}],"b":{}}`;
  const pretty = indentJson(raw);
  assert.equal(pretty.replace(/\s/g, ''), raw);
  assert.deepEqual(JSON.parse(pretty), JSON.parse(raw));
  assert.equal(foldRanges(pretty, 1).length, 1);
  assert.equal(foldRanges(pretty, 2).length, 1);
  assert.equal(parseDraft('  {}', 'array').offset, 2);
  assert.ok(parseDraft('{"a":1 "b":2}').error);
  for (const text of ['0', 'false', '""', 'null'])
    assert.deepEqual(parseDraft(text).value, JSON.parse(text));
}

// 分组对象把折叠按钮移到字段标题行。普通面板和由外层提供标题的对象各自保留原布局。
{
  const { renderToStaticMarkup } = require('react-dom/server');
  require.extensions['.scss'] = () => {};
  require.extensions['.svg'] = (module) => {
    module.exports = 'svg';
  };
  const ObjectField =
    require('../packages/json-editor/src/renderers/Object').default;
  const field = new ObjectField({
    jsonKey: 'group',
    keyRoute: 'group',
    schemaStore: { pageScreen: 'mobileScreen' },
    jsonStore: {
      options: { cache: false },
      readField: () => ({ name: '上海' }),
    },
    targetJsonSchema: {
      type: 'object',
      title: '地区',
      boxTitle: '内部标题',
      showKey: true,
      description: '选择地区',
      properties: { name: { type: 'input', title: '名称' } },
      propertyOrder: ['name'],
    },
    renderChild: ({ keyRoute }) => keyRoute,
  });
  field.setState = (patch) => Object.assign(field.state, patch);
  const render = () => renderToStaticMarkup(field.render());
  const normal = render();
  assert.match(normal, /content-item je-panel.*je-panel-header.*内部标题/);
  const schema = field.props.targetJsonSchema;
  schema.grouped = false;
  assert.equal(render(), normal);

  schema.grouped = true;
  const grouped = render();
  assert.match(grouped, /je-object-group.*je-panel-header.*地区.*（group）/);
  assert.match(
    grouped,
    /选择地区.*display-source-btn.*je-collapse.*group-name/,
  );
  assert.doesNotMatch(
    grouped,
    /content-item je-panel|je-panel-kind|内部标题|对象配置/,
  );
  field.collapseChange({ preventDefault() {}, stopPropagation() {} });
  const collapsed = render();
  assert.match(collapsed, /aria-label="展开地区" aria-expanded="false"/);
  assert.match(collapsed, /名称 · 上海.*object-content\s+closed/);

  schema.showCodeViewBtn = false;
  assert.doesNotMatch(render(), /display-source-btn/);
  schema.wrapWithPanel = false;
  const plain = render();
  assert.doesNotMatch(plain, /je-object-group|je-panel-header|closed/);
  assert.match(plain, /group-name/);
}

// 扩展渲染器也应直接收到最终数据路径，显隐判断和读写使用同一个父对象。
{
  require.extensions['.css'] = () => {};
  const { renderToStaticMarkup } = require('react-dom/server');
  const renderField = require('../packages/json-editor/src/core/MappingRender').default;
  const { registerRenderer } = require('../packages/json-editor/src/core/factory');
  const RootStore = require('../packages/json-editor/src/store').default;
  const { JSONEditorStore: jsonStore, JSONSchemaStore: schemaStore } = new RootStore();
  let save;
  registerRenderer({
    type: 'path-test',
    component: ({ keyRoute, jsonStore }) => {
      save = value => jsonStore.updateFormValueData(keyRoute, value);
      return jsonStore.getJSONDataByKeyRoute(keyRoute);
    },
  });
  jsonStore.jsonChange({ group: { title: '原路径', visible: false }, data: { card: { title: '根路径', visible: true } } });
  const render = (name, onShow) => renderToStaticMarkup(renderField({
    keyRoute: 'group-title', jsonStore, schemaStore,
    targetJsonSchema: { type: 'path-test', name, onShow },
  }));
  assert.equal(render('data.card.title', 'visible'), '根路径');
  save('修改');
  assert.equal(render('data.card.title'), '修改');
  for (const name of [undefined, '', 'data.bad-key']) assert.equal(render(name), '原路径');
}

// Select 用字符串序号传递复杂值，过期选项仅用于回显，提交时保留对象和标签。
{
  const React = require('react');
  const { Select } = require('antd');
  const SelectField = require('../packages/json-editor/src/renderers/Select').default;
  const options = [
    { label: '上海', value: { id: 1 } },
    { label: '北京', value: { id: 2 } },
  ];
  const previous = { label: '已移除', value: { id: 3 } };
  let saved;
  const field = new SelectField({
    keyRoute: 'city',
    schemaStore: {},
    jsonStore: {
      readField: () => [options[0], previous],
      updateFormValueData: (route, value) => { saved = { route, value }; },
    },
    targetJsonSchema: { type: 'select', multiple: true, withLabel: true, options },
  });
  function findSelect(node) {
    if (!React.isValidElement(node)) return;
    if (node.type === Select) return node.props;
    return React.Children.toArray(node.props.children).map(findSelect).find(Boolean);
  }
  const select = findSelect(field.render());
  assert.deepEqual(select.value, ['0', '2']);
  assert.equal(select.showSearch.optionFilterProp, 'label');
  assert.deepEqual(select.options[2], { label: '已移除', value: '2', disabled: true });
  select.onChange(['1', '2']);
  assert.deepEqual(saved, { route: 'city', value: [options[1], previous] });
  select.onChange([]);
  assert.deepEqual(saved.value, []);
}
