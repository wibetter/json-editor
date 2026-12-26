const assert = require('node:assert/strict');
const { autorun } = require('mobx');
const Store = require('../packages/json-editor/src/store/JSONEditorStore').default;
const RootJSONStore = require('../packages/json-editor/src/store').default;

// 展示层级和数据层级可以独立变化。对象、数组的普通子项继承新路径，显式 name 重新从根开始。
{
  const { nameToKeyRoute, schemaError } = require('@wibetter/json-utils');
  const { objectSummary, rowSummary } = require('../packages/json-editor/src/utils/panelSummary');
  const { JSONEditorStore: data, JSONSchemaStore: model } = new RootJSONStore();
  const label = { type: 'input', title: '标题', name: 'payload.info.title', default: '默认' };
  const items = { type: 'object', properties: {
    count: { type: 'number', default: 0 },
    label,
  } };
  const group = { type: 'object', name: 'payload.settings', properties: {
    label,
    'keep-key': { type: 'boolean', name: '', default: true },
    locked: { type: 'input', name: 'locked', readOnly: true, default: '只读' },
    rows: { type: 'array', name: 'payload.rows', items, 'maximum-child': 2 },
  } };
  const schema = { type: 'object', properties: { group } };
  const incoming = { payload: { info: { title: '现有', extra: 1 }, settings: { 'keep-key': false } } };
  model.initJSONSchemaData(schema);
  data.initJSONData(incoming);
  assert.equal(nameToKeyRoute('payload.info.title'), 'payload-info-title');
  assert.equal(nameToKeyRoute('a.b~1'), 'a-b~01');
  assert.deepEqual(data.JSONEditorObj, {
    payload: { ...incoming.payload, rows: [{ count: 0 }] }, locked: '只读',
  });
  const changes = [];
  data.initOnChange(next => changes.push(next));
  data.updateFormValueData('locked', '非法');
  assert.equal(changes.length, 0);
  data.updateFormValueData('payload-info-title', '新值');
  assert.equal(changes[0].payload.info.title, '新值');
  assert.equal(incoming.payload.info.title, '现有');
  assert.deepEqual(objectSummary({ ...group, summaryFields: ['label'] }, {}, data.JSONEditorObj), ['标题 · 新值']);
  assert.equal(rowSummary({ items, summaryFields: ['label'] }, [{}], 0, data.JSONEditorObj), '新值');
  assert.equal(data.addArrayItem('payload-rows'), 1);
  assert.equal(data.addArrayItem('payload-rows'), undefined);
  assert.deepEqual(data.getJSONDataByKeyRoute('payload-rows-1'), { count: 0 });
  model.JSONSchemaChange({ ...schema, title: '修改标题' });
  assert.equal(data.readField('payload-info-title'), '新值');
  assert.equal(data.readField('payload-info-extra'), 1);
  model.JSONSchemaChange({ type: 'number', name: 'data.size', default: 10 }, { data: { size: 0 } });
  assert.deepEqual(data.JSONEditorObj, { data: { size: 0 } });
  for (const name of ['has-dash', 'bad.path-key', 'a..b', '__proto__.foo']) {
    const invalid = { type: 'object', properties: { 'old-key': { ...label, name } } };
    assert.match(schemaError(invalid), /old-key\.name/);
    assert.equal(nameToKeyRoute(name), '');
    model.JSONSchemaChange(invalid, {});
    assert.deepEqual(data.JSONEditorObj, { 'old-key': '默认' });
  }
}

// 初次挂载及受控替换都应保留传入的数组默认值，与 Schema 的编辑时间无关。
const { JSONSchemaStore, JSONEditorStore } = new RootJSONStore();
const tags = { type: 'array', items: { type: 'input' }, default: ['first'] };
JSONSchemaStore.initJSONSchemaData(tags);
JSONEditorStore.initJSONData(undefined);
assert.deepEqual(JSONSchemaStore.JSONSchemaObj, tags);
assert.deepEqual(JSONEditorStore.JSONEditorObj, ['first']);
const updatedTags = { ...tags, default: ['updated'], lastUpdateTime: 1 };
JSONSchemaStore.JSONSchemaChange(updatedTags, undefined);
assert.deepEqual(JSONSchemaStore.JSONSchemaObj, updatedTags);
assert.deepEqual(JSONEditorStore.JSONEditorObj, ['updated']);

// 根事件表只接受业务数据。忽略旧 Schema 的 default，重置和清空后均不混入 lastUpdateTime。
const events = {type: 'event-action', default: {init: {actions: []}}};
const savedEvents = {click: {actions: [{ actionType: 'reload', componentId: 'sales' }]}};
JSONSchemaStore.initJSONSchemaData(events);
JSONEditorStore.initJSONData(undefined);
assert.deepEqual(JSONEditorStore.JSONEditorObj, {});
JSONEditorStore.initJSONData(savedEvents);
assert.deepEqual(JSONEditorStore.JSONEditorObj, savedEvents);
JSONEditorStore.updateFormValueData('', {});
assert.deepEqual(JSONEditorStore.JSONEditorObj, {});
JSONSchemaStore.JSONSchemaChange(events, savedEvents);
assert.deepEqual(JSONEditorStore.JSONEditorObj, savedEvents);
JSONSchemaStore.JSONSchemaChange({...events, reset:true});
assert.deepEqual(JSONEditorStore.JSONEditorObj, {});

// 根值及会话缓存中的 CSS 属性也应合并成单边简写。
const frameSchema = { type: 'border', borderMode: 'theme' };
const frameData = { borderTopWidth: '2px', borderTopStyle: 'solid' };
JSONSchemaStore.initJSONSchemaData(frameSchema);
JSONEditorStore.initJSONData(frameData);
assert.deepEqual(JSONEditorStore.JSONEditorObj, { borderTop: '2px solid' });
JSONSchemaStore.JSONSchemaChange(frameSchema, frameData);
assert.deepEqual(JSONEditorStore.JSONEditorObj, { borderTop: '2px solid' });

const store = new Store({});
store.jsonChange({ a: 1, b: 2 });
let count = 0;
const stop = autorun(() => { store.readField('b'); count++; });
const commits = [];
store.initOnChange(value => commits.push(value));
store.updateFormValueData('a', 3);
store.updateFormValueData('new-child-leaf', 4);
assert.equal(commits.length, 2);
assert.equal(count, 1);
assert.equal(commits[1].new.child.leaf, 4);
commits[1].new.child.leaf = 9;
assert.equal(store.readField('new-child-leaf'), 4);
store.updateFormValueData('b', 5);
assert.equal(count, 2);
stop();

const { expressionScope } = require('../packages/json-editor/src/formula');
let touched = 0;
const scope = expressionScope({ title: 'root', get unrelated() { touched++; return 5; } }, { title: 'parent', child: { a: 1 } });
assert.equal(scope.title, 'parent');
assert.equal(touched, 0);
assert.deepEqual(Object.keys(scope).sort(), ['child', 'title', 'unrelated']);
assert.equal(scope.unrelated, 5);

const { rowIds, listPage, pageSize } = require('../packages/json-editor/src/utils/listPage');
store.jsonChange({rows: [1, 1, 2]});
const rows = store.readField('rows');
const originalIds = rowIds(rows).slice();
store.deleteArrayIndex('rows', 0);
assert.deepEqual(rowIds(rows), originalIds.slice(1));
store.addArrayItem('rows', 0);
assert.equal(rowIds(rows)[2], originalIds[2]);
assert.notEqual(rowIds(rows)[1], originalIds[1]);
assert.deepEqual(listPage(pageSize + 1, 3), {
  page: 2, start: pageSize, end: pageSize * 2, pageSize,
});
assert.deepEqual(listPage(21, 2, 10), {page:2,start:10,end:20,pageSize:10});
assert.deepEqual(listPage(21, 2, 10, false), {page:1,start:0,end:21,pageSize:10});
assert.equal(listPage(0, 2).page, 1);
for (const invalid of [0, -1, 1.5, null]) {
  assert.equal(listPage(21, 2, invalid).pageSize, pageSize);
}

const Module = require('node:module');
const originalLoad = Module._load;
let JsonView;
let CodeEditor;
let CssEditor;
try {
  Module._load = function (name, ...args) {
    if (name === 'react-ace' || name.startsWith('ace-builds/') || name.endsWith('.scss')) return {};
    return originalLoad.call(this, name, ...args);
  };
  JsonView = require('../packages/json-editor/src/components/JsonView').default;
  CodeEditor = require('../packages/json-editor/src/renderers/CodeAreaForm/CodeEditor').default;
  CssEditor = require('../packages/json-editor/src/customRenderers/CssCode/CssEditor').default;
} finally { Module._load = originalLoad; }

// Ace 替换选区时先删除再插入。中间的空字符串和语法错误的草稿都应留在本地。
const sources = [];
const code = new CodeEditor({
  value: '() => {}',
  readOnly: false,
  onChange: source => sources.push(source),
});
code.setState = change => Object.assign(code.state, change);
const originalEval = global.eval;
const originalFunction = global.Function;
let executions = 0;
try {
  const recordExecution = function () { executions++; };
  global.eval = recordExecution;
  global.Function = recordExecution;
  const invalid = 'function format() {\n  const = 0;\n}';
  code.edit('');
  code.edit(invalid);
  code.flush();
  assert.equal(code.state.draft, invalid);
  assert.match(code.state.error, /第 2 行，第 9 列/);
  assert.deepEqual(sources, []);
  const valid = '  missingAtRuntime();\nthrow new Error("仅解析");\n';
  code.edit(valid);
  code.flush();
  assert.equal(code.state.error, '');
  assert.deepEqual(sources, [valid]);
  code.edit('');
  code.flush();
  assert.deepEqual(sources, [valid, '']);
  assert.equal(executions, 0);
} finally {
  global.eval = originalEval;
  global.Function = originalFunction;
}
code.edit('const');
code.flush();
assert.ok(code.state.error);
assert.equal(sources.length, 2);
const oldCodeProps = code.props;
code.props = { ...oldCodeProps, value: 'x => x' };
code.componentDidUpdate(oldCodeProps);
assert.deepEqual(code.state, { draft: 'x => x', error: '' });
code.props = { ...code.props, readOnly: true };
code.edit('x => x + 1');
code.flush();
assert.equal(code.state.draft, 'x => x');
assert.equal(sources.length, 2);

const emitted = [];
const view = new JsonView({jsonData: {}, onChange: data => emitted.push(data)});
view.setState = change => Object.assign(view.state, change);
view.edit('{');
view.flush();
assert.equal(view.state.draft, '{');
assert.ok(view.state.error);
assert.deepEqual(emitted, []);
view.edit('  false');
view.componentWillUnmount();
assert.deepEqual(emitted, [false]);
const previous = view.props;
view.props = {...previous, jsonData: false};
view.componentDidUpdate(previous);
assert.equal(view.state.draft, '  false');
view.edit('1');
const prevEcho = view.props;
view.props = {...previous, jsonData: 0};
view.componentDidUpdate(prevEcho);
view.flush();
assert.equal(view.state.draft, '0');
assert.deepEqual(emitted, [false]);

let imports = 0;
let htmlConversions = 0;
/**
 * 构造最小富文本状态测试替身。保留内容引用，并统计 HTML 转换次数以验证选择变化的行为。
 */
const makeState = content => ({
  getCurrentContent: () => content,
  toHTML: () => { htmlConversions++; return content.html; },
});
let TextEditor;
try {
  Module._load = function (name, ...args) {
    if (name === 'braft-editor') return Object.assign(() => null, { use() {}, createEditorState(html) { imports++; return makeState({html}); } });
    if (name.startsWith('braft-extensions/')) return () => ({});
    if ( /\.(scss|css)$/.test(name)) return {};
    return originalLoad.call(this, name, ...args);
  };
  TextEditor = require('../packages/json-editor/src/renderers/TextEditor').default;
} finally { Module._load = originalLoad; }
let html = 'initial';
const rich = new TextEditor({jsonStore:{getJSONDataByKeyRoute: () => html, updateFormValueData: (k,v) => {html=v;}}, schemaStore:{}, keyRoute:'text', targetJsonSchema:{}});
rich.forceUpdate = () => {};
rich.render();
assert.equal(imports, 0);
rich.state.isClosed = false;
rich.render();
const selection = makeState(rich.editorState.getCurrentContent());
rich.handleEditorChange(selection);
rich.render();
assert.equal(rich.editorState, selection);
assert.equal(htmlConversions, 0);
const edit = makeState({html:'edited'});
rich.handleEditorChange(edit);
rich.render();
assert.equal(rich.editorState, edit);
assert.equal(imports, 1);
assert.equal(htmlConversions, 1);
html = 'external';
rich.render();
assert.equal(imports, 2);

const cache = require('../packages/json-editor/src/utils/webCache');
const oldWindow = global.window;
global.window = {sessionStorage:{getItem:()=>null,setItem(){}}};
const { catchJsonDataByWebCache } = require('../packages/json-editor/src/mixins');
const frameStore = {editorKey: 'frame-editor', options: {}};
cache.saveJSONEditorCache(frameStore, 'formData', 'frame-border', { value: frameData, timestamp: 1 });
let restored;
catchJsonDataByWebCache.call({
  props: {
    targetJsonSchema: frameSchema,
    jsonStore: {
      ...frameStore,
      getJSONDataByKeyRoute: () => ({}),
      updateFormValueData: (_, value) => { restored = value; },
    },
  },
}, 'frame');
assert.deepEqual(restored, { borderTop: '2px solid' });
cache.flushJSONEditorCache();
global.window = oldWindow;

// 检查嵌套选择器、带分号的 URL 和 !important 的往返转换，以及语法错误和清空的处理。
const {parseCustomCss, formatCustomCss} = require('../packages/json-editor/src/utils/customCss');
const css = {color: 'var(--ink)', '&:hover': {'background-image': 'url("a;b.png")', opacity: '0.5 !important'}};
assert.deepEqual(JSON.parse(JSON.stringify(parseCustomCss(formatCustomCss(css)))), css);
assert.throws(() => parseCustomCss('a { color:'));
assert.equal(parseCustomCss('').color, undefined);
assert.throws(() => parseCustomCss('@import "theme.css";'));
assert.equal(formatCustomCss({ $$id: 'item', color: null, opacity: 0 }), 'opacity: 0;');

// 同一段源码在行内与放大编辑时共用草稿，受控回填不得把手写格式替换为对象的格式。
{
  const model = new RootJSONStore();
  const data = model.JSONEditorStore;
  model.JSONSchemaStore.initJSONSchemaData({
    type: 'object',
    properties: { title: { type: 'input' }, custom: { type: 'css-code' } },
  });
  data.setOptions({ cache: false });
  data.initJSONData({ title: '卡片', custom: { color: 'red' } });
  const saved = [];
  data.initOnChange(value => saved.push(value));
  const editor = new CssEditor({
    source: formatCustomCss(data.readField('custom')),
    readOnly: false,
    expanded: false,
    onChange: styles => data.updateFormValueData('custom', styles),
  });
  // 模拟 React 延迟提交。Store 一旦收到通知就可能同步触发 Ace 重新渲染。
  const updates = [];
  editor.setState = (patch, callback) => updates.push({ patch, callback });
  const commit = () => {
    const batch = updates.splice(0);
    for (const { patch } of batch) Object.assign(editor.state, patch);
    for (const { callback } of batch) callback?.();
  };
  const sync = patch => {
    const previous = editor.props;
    editor.props = { ...previous, ...patch };
    editor.componentDidUpdate(previous);
    commit();
  };
  const source = '/* 说明 */ root{color: blue !important}\n@media (width < 500px){.title{font-size: 14px}}';
  editor.edit('');
  editor.edit(source);
  editor.flush();
  assert.equal(saved.length, 0);
  commit();
  const expected = {
    root: { color: 'blue !important' },
    '@media (width < 500px)': { '.title': { 'font-size': '14px' } },
  };
  assert.deepEqual(saved, [{ title: '卡片', custom: expected }]);
  sync({ source: formatCustomCss(data.readField('custom')) });
  assert.equal(editor.state.draft, source);
  editor.edit(source + '  ');
  editor.flush();
  editor.edit('root {');
  editor.flush();
  sync({ expanded: true });
  assert.equal(editor.state.draft, 'root {');
  assert.match(editor.state.error, /第 1 行，第 1 列.*右花括号/);
  assert.equal(saved.length, 1);
  editor.edit('');
  editor.flush();
  commit();
  assert.equal(editor.state.error, '');
  assert.deepEqual(saved[1], { title: '卡片', custom: {} });
  sync({ source: '' });
  editor.edit('color: orange;');
  editor.flush();
  sync({ source: 'color: green;' });
  editor.flush();
  assert.deepEqual(editor.state, { draft: 'color: green;', error: '' });
  editor.edit('color: b;');
  editor.flush();
  editor.edit('color: blue;');
  editor.flush();
  commit();
  assert.deepEqual(saved.slice(2), [{ title: '卡片', custom: { color: 'blue' } }]);
  sync({ source: 'color: blue;' });
  sync({ readOnly: true });
  editor.edit('');
  editor.flush();
  commit();
  assert.equal(saved.length, 3);
}

// 新增行不依赖首行，显式空列表不会产生虚假记录。
for (const [items, expected] of [
  [{type:'number'},0], [{type:'array',default:[],items:{type:'number'}},[]],
  [{type:'object',properties:{name:{type:'input',default:'新行'}}},{name:'新行'}],
]) {
  const root = new RootJSONStore();
  root.JSONSchemaStore.initJSONSchemaData({type:'array',items});
  const model = root.JSONEditorStore;
  model.initJSONData([]);
  model.addArrayItem('');
  model.addArrayItem('');
  assert.deepEqual(JSON.parse(JSON.stringify(model.JSONEditorObj)),[expected,expected]);
}

// 排序保留行和嵌套列表的引用，仅对外发送独立快照。
const sourceRows = [{name:'A', values:[1]}, {name:'B', values:[2]}];
const sorting = new RootJSONStore();
const sortedStore = sorting.JSONEditorStore;
sorting.JSONSchemaStore.initJSONSchemaData({
  type:'array', items:{type:'object', properties:{
    name:{type:'input'}, values:{type:'array', items:{type:'number'}, default:[0]},
  }},
});
sortedStore.setOptions({cache:false});
sortedStore.initJSONData(sourceRows);
assert.equal('initJsonData' in sortedStore, false);
assert.equal('getInitJsonDataByKeyRoute' in sortedStore, false);
const sorted = sortedStore.readField('');
const [firstRow, secondRow] = sorted;
const initialIds = rowIds(sorted).slice();
const initialChildren = rowIds(firstRow.values);
const sortedCommits = [];
sortedStore.initOnChange(data => sortedCommits.push(data));
const {message} = require('antd');
const success = message.success;
try {
  message.success = () => {};
  sortedStore.sortArrayItem('', 0, 'down');
  assert.equal(sorted[1], firstRow);
  assert.equal(sorted[0], secondRow);
  assert.equal(rowIds(sorted[1].values), initialChildren);
  assert.deepEqual(rowIds(sorted), [initialIds[1], initialIds[0]]);
  sortedCommits[0][1].values[0] = -1;
  assert.equal(firstRow.values[0], 1);
  sortedStore.sortArrayItem('', 1, 'up');
  sortedStore.sortArrayItem('', -1, 'down');
  assert.equal(sortedCommits.length, 2);
  assert.deepEqual(rowIds(sorted), initialIds);
  assert.equal(sorted[0], firstRow);
} finally {
  message.success = success;
}
sortedStore.addArrayItem('');
sortedStore.addArrayItem('');
sortedStore.updateFormValueData('2-values-0', 7);
assert.equal(sorted[3].values[0], 0);
assert.equal(sorting.JSONSchemaStore.jsonSchema.items.properties.values.default[0], 0);
sortedStore.updateFormValueData('0-values-0', 3);
assert.deepEqual(sourceRows, [{name:'A',values:[1]}, {name:'B',values:[2]}]);

const originalRow = {nested:{list:[{event:{params:{x:1}}}]}};
store.jsonChange({rows:[originalRow]});
store.addArrayItem('rows',0);
store.updateFormValueData('rows-1-nested-list-0-event-params-x', 2);
assert.equal(store.readField('rows-0-nested-list-0-event-params-x'),1);
assert.equal(originalRow.nested.list[0].event.params.x,1);
assert.equal(store.readField('rows-1-nested-list-0-event-params-x'),2);

global.window = {sessionStorage:{getItem:()=>null,setItem(){}}};
const listRoot = new RootJSONStore();
listRoot.JSONSchemaStore.initJSONSchemaData({type:'object',properties:{rows:tags}});
const listStore = listRoot.JSONEditorStore;
listStore.initJSONData({rows:['a','b']});
const snapshots = [];
listStore.initOnChange(data=>snapshots.push(data));
listStore.updateFormValueData('rows-0','aaa');
listStore.deleteArrayIndex('rows',0);
catchJsonDataByWebCache.call({props:{jsonStore:listStore,targetJsonSchema:tags.items}},'rows-0');
assert.equal(snapshots.length,2);
assert.deepEqual(listStore.readField('rows').slice(),['b']);
cache.flushJSONEditorCache();
global.window = oldWindow;

const hyphen = new RootJSONStore();
hyphen.JSONSchemaStore.initJSONSchemaData({type:'object',properties:{'maximum-child':{type:'number'},a:{type:'object',properties:{b:{type:'input'}}},'a-b':{type:'input'}}});
const paths = hyphen.JSONEditorStore;
paths.initJSONData({'maximum-child':10,'a-b':'flat',a:{b:'inner'}});
paths.updateFormValueData('maximum~1child',9);
paths.updateFormValueData('a~1b','new');
assert.equal(paths.readField('maximum~1child'),9);
assert.equal(paths.JSONEditorObj['maximum-child'],9);
assert.equal(paths.JSONEditorObj.maximum,undefined);
assert.equal(paths.readField('a-b'),'inner');
assert.equal(paths.readField('a~1b'),'new');

const locked = new RootJSONStore();
locked.JSONSchemaStore.initJSONSchemaData({type:'object',properties:{list:{...tags,readOnly:true},other:{type:'number'}}});
const lockedData = locked.JSONEditorStore;
lockedData.initJSONData({list:['a'],other:0});
let notifications = 0;
lockedData.initOnChange(()=>notifications++);
lockedData.jsonChange({});
lockedData.updateFormValueData('list-0','b');
lockedData.deleteArrayIndex('list',0);
lockedData.addArrayItem('list');
lockedData.updateFormValueData('other',1);
assert.equal(notifications,1);
assert.deepEqual(lockedData.JSONEditorObj.list,['a']);

// #156 解析只产生诊断，卸载后已排队的微任务不得提交或运行源码。
const queued = new CodeEditor({value:'',readOnly:false,onChange:()=>assert.fail('卸载后提交')});
queued.edit('globalThis.__codeareaProbe = true');
queued.componentWillUnmount();
queued.flush();
assert.equal(globalThis.__codeareaProbe,undefined);

global.window = {sessionStorage:{getItem:()=>null,setItem(){}}};
const clearRoot = new RootJSONStore();
clearRoot.JSONSchemaStore.initJSONSchemaData({type:'object',properties:{item:{type:'select'}}});
const field = clearRoot.JSONEditorStore;
field.initJSONData({});
for (const next of [false,0,'',null,undefined]) {
  field.updateFormValueData('item','old');
  field.updateFormValueData('item',next);
  catchJsonDataByWebCache.call({props:{jsonStore:field,targetJsonSchema:{type:'select'}}},'item');
  assert.equal(field.readField('item'),next);
}
cache.flushJSONEditorCache();
global.window = oldWindow;

for (const [kind,initial,next] of [['string','hello',''],['boolean',true,false],['number',1,0],['array',[1],[]]]) {
  const results = [];
  const rootView = new JsonView({kind,jsonData:initial,onChange:v=>results.push(v)});
  rootView.setState=change=>Object.assign(rootView.state,change);
  rootView.edit('{}'); rootView.flush();
  assert.ok(rootView.state.error);
  rootView.edit(JSON.stringify(next)); rootView.flush();
  assert.deepEqual(results,[next]);
}

const host = new RootJSONStore();
const managed = {type:'object',properties:{title:{type:'input'},remove:{type:'number'}}};
host.JSONSchemaStore.initJSONSchemaData(managed);
host.JSONEditorStore.initJSONData({title:'A',remove:1,hidden:'keep',lastUpdateTime:'business'});
host.JSONSchemaStore.JSONSchemaChange({type:'object',properties:{title:{type:'input',title:'改名'}}});
host.JSONEditorStore.updateFormValueData('title','B');
assert.deepEqual(host.JSONEditorStore.JSONEditorObj,{title:'B',hidden:'keep',lastUpdateTime:'business'});
host.JSONSchemaStore.JSONSchemaChange({...managed,reset:true});
assert.equal(host.JSONEditorStore.JSONEditorObj.hidden,undefined);

// #183 行值可以重复。非相邻拖动只发一次通知，移动后在新路径编辑，撤销只恢复删除的行。
{
  const root = new RootJSONStore();
  const model = root.JSONEditorStore;
  root.JSONSchemaStore.initJSONSchemaData({
    type: 'array',
    items: { type: 'input' },
    'minimum-child': 2,
    'maximum-child': 4,
  });
  model.initJSONData(['A', 'B', 'A']);
  const data = model.readField('');
  const ids = rowIds(data).slice();
  const writes = [];
  model.initOnChange(value => writes.push(value));
  assert.ok(model.moveArrayItem('', 0, 2));
  assert.deepEqual(rowIds(data), [ids[1], ids[2], ids[0]]);
  assert.deepEqual(writes, [['B', 'A', 'A']]);
  assert.equal(model.moveArrayItem('', 0, 3), false);
  assert.equal(model.moveArrayItem('', 1, 1), false);
  assert.equal(model.moveArrayItem('', -1, 0), false);
  assert.equal(writes.length, 1);

  // 前一条记录在撤销前已经改名。恢复原位置与 ID 的同时，其他记录的编辑结果必须保留。
  model.updateFormValueData('2', 'C');
  const undo = model.deleteArrayIndex('', 1);
  assert.equal(model.deleteArrayIndex('', 0), undefined);
  model.updateFormValueData('0', 'D');
  assert.equal(undo(), 1);
  assert.equal(undo(), undefined);
  assert.deepEqual(rowIds(data), [ids[1], ids[2], ids[0]]);
  assert.deepEqual(model.JSONEditorObj, ['D', 'A', 'C']);
  assert.equal(writes.length, 5);

  // 撤销仍受数量上限、只读约束和原数组身份保护，不能写入宿主替换的新数组。
  const stale = model.deleteArrayIndex('', 0);
  model.addArrayItem('', 0);
  model.addArrayItem('');
  assert.equal(stale(), undefined);
  assert.equal(model.addArrayItem(''), undefined);
  model.initJSONData(['new', 'document']);
  assert.equal(stale(), undefined);
  assert.deepEqual(model.JSONEditorObj, ['new', 'document']);
  assert.equal(lockedData.moveArrayItem('list', 0, 1), false);
}

// #183 摘要使用显隐表达式的根作用域和当前行。选择器显示名称，避免隐藏字段、密钥和源码泄露。
{
  const { objectSummary, rowSummary } = require('../packages/json-editor/src/utils/panelSummary');
  const properties = {
    region: { type: 'cascader', title: '地区', options: [
      { value: 'east', label: '华东', children: [{ value: 'sh', label: '上海' }] },
    ] },
    choices: { type: 'select', title: '渠道', multiple: true, withLabel: true },
    enabled: { type: 'boolean', title: '启用' },
    amount: { type: 'number', title: '金额', onShow: 'allow && !enabled' },
    token: { type: 'input' },
    note: { type: 'input', sensitive: true },
    code: { type: 'code-area' },
  };
  const keys = Object.keys(properties);
  const schema = { type: 'object', properties, propertyOrder: keys, summaryFields: keys };
  const value = {
    region: ['east', 'sh'], choices: [{ value: 1, label: '网站' }], enabled: false,
    amount: 0, token: 'secret', note: 'private', code: 'source',
  };
  assert.deepEqual(objectSummary(schema, value, { allow: true, enabled: true }), [
    '地区 · 华东 / 上海', '渠道 · 网站', '启用 · 关闭', '金额 · 0',
  ]);
  assert.deepEqual(objectSummary({ ...schema, summaryFields: false }, value, {}), []);

  // 行名和整个面板的折叠摘要独立配置。数值 0、布尔 false、重复值和带连字符的字段名均可预览。
  const list = { items: schema, summaryFields: ['enabled', 'amount'], summaryField: 'amount' };
  assert.equal(rowSummary(list, [value], 0, { allow: true }), '关闭 · 0');
  assert.equal(rowSummary(list, [value], 0, { allow: true }, true), '0');
  assert.equal(rowSummary(list, [value], 0, { allow: false }, true), '');
  assert.equal(rowSummary({ items: { type: 'boolean' } }, [false], 0, {}), '关闭');
  const item = { type: 'object', properties: { 'a-b': { type: 'input' } } };
  assert.equal(rowSummary({ items: item, summaryField: 'a-b' }, [{ 'a-b': '甲' }], 0, {}), '甲');
}
