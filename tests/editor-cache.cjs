const assert = require('node:assert/strict');
const {
  catchJsonDataByWebCache,
} = require('../packages/json-editor/src/mixins');
const Store =
  require('../packages/json-editor/src/store/JSONEditorStore').default;
const {
  getJSONEditorCache: get,
  saveJSONEditorCache: save,
  flushJSONEditorCache: flush,
  clearEditorCache: clear,
  releaseEditorCache: release,
  invalidateArrayCache,
} = require('../packages/json-editor/src/utils/webCache');

const records = new Map([
  ['host', 'keep'],
  ['json-editor-cache', 'legacy'],
]);
const calls = [];
let failWrite;
let pagehide;
global.window = {
  sessionStorage: {
    getItem(key) {
      calls.push(['get', key]);
      return records.get(key) ?? null;
    },
    setItem(key, data) {
      calls.push(['set', key]);
      failWrite?.(key);
      records.set(key, data);
    },
    removeItem(key) {
      calls.push(['remove', key]);
      records.delete(key);
    },
  },
  addEventListener(name, callback) {
    if (name === 'pagehide') pagehide = callback;
  },
  removeEventListener(name, callback) {
    if (name === 'pagehide' && pagehide === callback) pagehide = undefined;
  },
};

const editor = (editorKey, documentVersion) => ({
  editorKey,
  options: { documentVersion },
});
const read = (store) => JSON.parse(records.get(store.editorKey));
const size = (store, category) => Object.keys(read(store)[category]).length;
const draft = (value) => ({ value, timestamp: 10 });

// 实例键原样使用。同一实例不同版本共用一个存储项，且不会读到彼此的值。
const a = new Store({});
a.initEditorKey('报表 A:1|%');
const b = editor('报表 A:1|%2');
const v0 = editor(a.editorKey, 0);
const v2 = editor(a.editorKey, 2);
assert.equal(a.editorKey, '报表 A:1|%');
for (const value of [false, 0, '']) {
  save(a, 'formData', 'name-input', draft(value));
  assert.equal(get(a, 'formData', 'name-input').value, value);
}
save(a, 'collapse', 'collapse:filters', false);
save(a, 'collapse', 'active:rows', 0);
save(a, 'recentColors', 'colors', ['#abc']);
save(v0, 'formData', 'name-input', draft('v0'));
save(v2, 'formData', 'name-input', draft('v2'));
save(b, 'formData', 'name-input', draft('b'));
assert.deepEqual(calls, [
  ['get', a.editorKey],
  ['get', b.editorKey],
]);
release(a.editorKey);
assert.equal(records.has(b.editorKey), false);
pagehide();
assert.equal(pagehide, undefined);
assert.deepEqual(calls.slice(2), [
  ['set', a.editorKey],
  ['set', b.editorKey],
]);
assert.equal(get(a, 'collapse', 'collapse:filters'), false);
assert.equal(get(a, 'collapse', 'active:rows'), 0);
assert.deepEqual(get(a, 'recentColors', 'colors'), ['#abc']);
assert.equal(get(a, 'formData', 'name-input').value, '');
assert.equal(get(v0, 'formData', 'name-input').value, 'v0');
assert.equal(get(v2, 'formData', 'name-input').value, 'v2');
assert.equal(get(v2, 'collapse', 'active:rows'), undefined);

// 已排队的写入不能复活被清除的实例，其他实例仍按原计划刷新。
save(a, 'formData', 'pending', draft(1));
save(b, 'collapse', 'collapse:filters', true);
calls.length = 0;
clear(a.editorKey);
assert.deepEqual(calls, [['remove', a.editorKey]]);
flush();
assert.deepEqual(calls.slice(1), [['set', b.editorKey]]);
assert.equal(records.has(a.editorKey), false);
assert.equal(get(a, 'formData', 'pending'), undefined);
assert.equal(get(v2, 'formData', 'name-input'), undefined);
assert.equal(get(a, 'recentColors', 'colors'), undefined);
assert.deepEqual(get(b, 'formData', 'name-input'), draft('b'));
assert.equal(records.get('host'), 'keep');
assert.equal(records.get('json-editor-cache'), 'legacy');
calls.length = 0;
clear('not-mounted');
assert.deepEqual(calls, [['remove', 'not-mounted']]);

// 恢复草稿不算再次编辑，避免挂载顺序改变原有的淘汰顺序和编辑时间。
const title = { type: 'input' };
const restored = new Store({
  JSONSchemaStore: { jsonSchema: { type: 'object', properties: { title } } },
});
restored.initEditorKey('restore');
restored.initJSONData({ title: 'original' });
save(restored, 'formData', 'title-input', draft('edited'));
flush();
calls.length = 0;
catchJsonDataByWebCache.call(
  {
    props: { jsonStore: restored, targetJsonSchema: title },
  },
  'title',
);
flush();
assert.equal(restored.readField('title'), 'edited');
assert.deepEqual(calls, []);
assert.equal(get(restored, 'formData', 'title-input').timestamp, 10);

// 恢复时传入的仍是原字段位置，也只按 name 保存和读取草稿。
{
  const RootStore = require('../packages/json-editor/src/store').default;
  const { JSONSchemaStore: model, JSONEditorStore: data } = new RootStore();
  const targetJsonSchema = { type: 'input', name: 'settings.card.text' };
  model.initJSONSchemaData({ type: 'object', properties: { title: targetJsonSchema } });
  data.initEditorKey('named');
  data.initJSONData({});
  data.updateFormValueData('settings-card-text', '草稿');
  assert.equal(get(data, 'formData', 'settings-card-text-input').value, '草稿');
  assert.equal(get(data, 'formData', 'title-input'), undefined);
  data.initJSONData({ settings: { card: { text: '原值' } } });
  catchJsonDataByWebCache.call({ props: { targetJsonSchema, jsonStore: data } }, 'title');
  assert.deepEqual(data.JSONEditorObj, { settings: { card: { text: '草稿' } } });
  clear(data.editorKey);
}

// 500 条时不淘汰，第 501 条触发清理。重新挂载和读取不改变写入顺序，修改会置后。
const full = editor('full');
function fill(store, category, count) {
  for (let i = 0; i < count; i++)
    save(store, category, 'f' + i, category === 'collapse' ? true : draft(i));
}
fill(full, 'collapse', 500);
fill(full, 'formData', 500);
save(full, 'formData', 'f0', draft('updated'));
release(full.editorKey);
assert.equal(size(full, 'collapse'), 500);
assert.equal(size(full, 'formData'), 500);
assert.equal(get(full, 'collapse', 'f0'), true);
save(full, 'collapse', 'f500', false);
flush();
assert.equal(size(full, 'collapse'), 301);
assert.equal(size(full, 'formData'), 500);
assert.equal(get(full, 'collapse', 'f199'), undefined);
assert.equal(get(full, 'collapse', 'f200'), true);
assert.equal(get(full, 'collapse', 'f500'), false);
save(editor('full', 1), 'formData', 'f0', draft('another version'));
flush();
assert.equal(size(full, 'formData'), 301);
assert.equal(get(full, 'formData', 'f200'), undefined);
assert.deepEqual(get(full, 'formData', 'f201'), draft(201));
assert.deepEqual(get(full, 'formData', 'f0'), draft('updated'));
assert.equal(size(full, 'collapse'), 301);

// 数组结构变化只影响本版本、本数组指定下标及之后的字段。
for (const store of [a, v2, b]) {
  for (const field of ['rows-0-name', 'rows-1-name', 'other-1-name'])
    save(store, 'formData', field, draft(field));
}
invalidateArrayCache(a, 'rows', 1);
flush();
assert.equal(get(a, 'formData', 'rows-1-name'), undefined);
assert.ok(get(a, 'formData', 'rows-0-name'));
assert.ok(get(a, 'formData', 'other-1-name'));
assert.ok(get(v2, 'formData', 'rows-1-name'));
assert.ok(get(b, 'formData', 'rows-1-name'));

// 存储配额不足只清理本次修改的类别，清理后重试一次。
for (const [category, other, error] of [
  ['formData', 'collapse', { name: 'QuotaExceededError' }],
  ['collapse', 'formData', { name: 'NS_ERROR_DOM_QUOTA_REACHED' }],
  ['formData', 'collapse', { code: 22 }],
  ['collapse', 'formData', { code: 1014 }],
]) {
  const owner = editor('quota');
  fill(owner, other, 70);
  flush();
  fill(owner, category, 210);
  let attempts = 0;
  failWrite = () => {
    if (++attempts === 1) throw error;
  };
  flush();
  failWrite = undefined;
  assert.equal(attempts, 2);
  assert.equal(size(owner, category), 10);
  assert.equal(size(owner, other), 70);
  assert.equal(get(owner, category, 'f199'), undefined);
  assert.ok(get(owner, category, 'f200'));
  clear(owner.editorKey);
}

// 持续溢出不会死循环，其他错误不会触发淘汰，同批其他实例仍能写入。
const blocked = editor('blocked');
const denied = editor('denied');
fill(blocked, 'formData', 210);
fill(denied, 'collapse', 60);
save(b, 'formData', 'next', draft(2));
calls.length = 0;
failWrite = (key) => {
  if (key === 'blocked') throw { name: 'QuotaExceededError' };
  if (key === 'denied') throw { name: 'SecurityError' };
};
flush();
failWrite = undefined;
assert.deepEqual(
  calls.map(([, key]) => key),
  ['blocked', 'blocked', 'denied', b.editorKey],
);
assert.equal(get(blocked, 'formData', 'f199'), undefined);
assert.deepEqual(get(blocked, 'formData', 'f200'), draft(200));
assert.equal(get(denied, 'collapse', 'f0'), true);
assert.deepEqual(Object.values(read(b).formData).at(-1), draft(2));

// 同一批两类都有修改时分别淘汰，条目不足 200 的类别清空。
const mixed = editor('mixed');
fill(mixed, 'collapse', 3);
fill(mixed, 'formData', 201);
failWrite = () => {
  failWrite = undefined;
  throw { name: 'QuotaExceededError' };
};
flush();
assert.equal(size(mixed, 'collapse'), 0);
assert.equal(size(mixed, 'formData'), 1);

// 实例数量不再挤占别的编辑器的缓存额度。
for (let i = 0; i < 120; i++)
  save(editor('case-' + i), 'formData', 'title', draft(i));
flush();
assert.deepEqual(get(editor('case-0'), 'formData', 'title'), draft(0));
assert.deepEqual(get(editor('case-119'), 'formData', 'title'), draft(119));

const anonymous = new Store({});
anonymous.initEditorKey();
const second = new Store({});
second.initEditorKey();
assert.notEqual(anonymous.editorKey, second.editorKey);
save(anonymous, 'collapse', 'filters', true);
flush();
release(anonymous.editorKey, true);
assert.equal(records.has(anonymous.editorKey), false);
const disabled = { editorKey: b.editorKey, options: { cache: false } };
calls.length = 0;
assert.equal(get(disabled, 'formData', 'next'), undefined);
save(disabled, 'formData', 'next', draft(3));
invalidateArrayCache(disabled, 'rows', 0);
flush();
assert.deepEqual(calls, []);
assert.deepEqual(get(b, 'formData', 'next'), draft(2));

// #183 同层数组排序时，嵌套对象的折叠与孙列表展开项要跟随原行，其他版本及相似前缀保持原样。
{
  const model = new Store({});
  model.initEditorKey('row-panels');
  model.jsonChange({ rows: [1, 1, 2] });
  save(model, 'collapse', 'active:rows', 0);
  save(model, 'collapse', 'collapse:rows-0-group', true);
  save(model, 'collapse', 'collapse:rows-1-group', false);
  save(model, 'collapse', 'active:rows-0-list', 2);
  save(model, 'collapse', 'active:rows2-0-list', 1);
  const previous = editor('row-panels', 7);
  save(previous, 'collapse', 'active:rows', 1);
  model.moveArrayItem('rows', 0, 2);
  assert.equal(get(model, 'collapse', 'active:rows'), 2);
  assert.equal(get(model, 'collapse', 'collapse:rows-2-group'), true);
  assert.equal(get(model, 'collapse', 'collapse:rows-0-group'), false);
  assert.equal(get(model, 'collapse', 'active:rows-2-list'), 2);
  assert.equal(get(model, 'collapse', 'active:rows2-0-list'), 1);
  assert.equal(get(previous, 'collapse', 'active:rows'), 1);

  // 副本分配新的行身份，不能误用原位置的展开状态。删除后原行应回到正确的下标。
  model.addArrayItem('rows', 1);
  assert.equal(get(model, 'collapse', 'active:rows-2-list'), undefined);
  assert.equal(get(model, 'collapse', 'active:rows-3-list'), 2);
  model.deleteArrayIndex('rows', 1);
  assert.equal(get(model, 'collapse', 'active:rows'), 2);
  assert.equal(get(model, 'collapse', 'active:rows-2-list'), 2);
  clear('row-panels');
}
delete global.window;
