/*
 * 结构锁定模式的回归用例。直接调用设计器 Store 模拟树操作、延迟回调和高级配置回写，
 * 同时核对 Schema 快照、变更通知及同页不同实例的状态。
 */
const assert = require('node:assert/strict');
const path = require('node:path');

// 沿用仓库测试使用的 TypeScript 配置和别名，允许在包内单独运行。
process.env.TS_NODE_PROJECT = path.resolve(__dirname, '../tsconfig.json');
process.env.TS_NODE_COMPILER_OPTIONS = JSON.stringify({ module: 'CommonJS' });
require('ts-node/register/transpile-only');
require('tsconfig-paths/register');
const Store = require('../src/store/JSONSchemaStore').default;

const schema = {
  type: 'object',
  propertyOrder: ['rows', 'name', 'status', 'legacy'],
  properties: {
    rows: {
      type: 'array',
      items: {
        type: 'object',
        propertyOrder: ['price'],
        properties: { price: { type: 'number', default: 1 } },
      },
    },
    name: { type: 'input', title: '名称' },
    status: { type: 'select', options: [{ label: '开启', value: 'on' }] },
    legacy: { type: 'input', enum: ['a'], enumextra: ['甲'] },
  },
};

const store = new Store();
const changes = [];
store.initOnChange((next) => changes.push(next));
store.initJSONSchemaData(schema);
assert.equal(store.lockStatus, false);
store.setLockStatus(true);

// 即使控件的回调晚于锁定执行，也不能重排、替换或增删节点，且不能改变时间戳和字段序号。
store.addChildJson('0-0');
store.addNextJsonData('1');
store.insertJsonData('1', 'copy', schema.properties.name);
store.editJsonKey('1', 'renamed');
store.deleteJsonByIndex('1');
store.deleteJsonByIndex_CurKey('0-0-0', 'price');
store.changeType(
  '0-0',
  'items',
  { type: 'input' },
  schema.properties.rows.items,
);
store.childElemSort('');
assert.equal(store.moveField('1', '0', true), false);
assert.equal(store.moveField('1', '0-0-0', false), false);
store.schemaChange({ type: 'boolean' });

// 高级配置不能伪造字段名、覆盖节点容器或整体替换逐行维护的选项。锁定时仍禁止复制。
store.editSchemaData('1', 'missing', { title: '不存在的字段' });
store.editSchemaData('0', 'rows', { items: { type: 'input' } });
store.updateSchemaData('', {
  type: 'input',
  properties: {},
  propertyOrder: [],
});
store.editSchemaData('2', 'status', { options: [] });
store.copyOptionItem('2', 0);
store.copyEnumItem('3', 0);
store.updateEnumItem('3', 1, 'b', '乙');
store.updateEnumKey('3', 1, 'b');
store.updateEnumText('3', 1, '乙');
assert.deepEqual(store.JSONSchemaObj, schema);
assert.equal(store.curJsonKeyIndex, 1);
assert.equal(changes.length, 0);

// 混合补丁只剔除本层结构键。数组项、深层字段、选项和枚举的已有属性仍能正常保存。
const patch = {
  title: '商品',
  type: 'input',
  properties: {},
  propertyOrder: [],
};
store.editSchemaData('0-0', 'items', Object.freeze(patch));
store.editSchemaData('0-0-0', 'price', { default: 0, isRequired: false });
store.updateOptionItem('2', 0, '关闭', 'off');
store.updateEnumItem('3', 0, 'b', '乙');
assert.equal(changes.length, 4);
const result = changes[3];
assert.deepEqual(result.properties.rows.items, {
  type: 'object',
  title: '商品',
  propertyOrder: ['price'],
  properties: { price: { type: 'number', default: 0, isRequired: false } },
});
assert.deepEqual(result.properties.status.options, [
  { label: '关闭', value: 'off' },
]);
assert.deepEqual(result.properties.legacy.enumextra, ['乙']);
assert.equal('lockStatus' in result, false);

// 外部切换到另一份已发布的 Schema 不触发回调。根字段的业务数据可以包含同名结构键。
store.initJSONSchemaData({ type: 'input-table' });
assert.equal(changes.length, 4);
const rows = [{ type: '分类', items: [], properties: { id: 1 } }];
store.editSchemaData('', '', { type: 'array', options: rows, default: rows });
assert.equal(changes.length, 5);
assert.equal(changes[4].type, 'input-table');
assert.deepEqual(changes[4].options, rows);
assert.deepEqual(changes[4].default, rows);

// 开发实例与发布实例之间不共享锁。移除 lockStatus 后恢复原有的结构编辑能力。
const other = new Store();
other.initJSONSchemaData(schema);
assert.equal(other.moveField('1', '0', true), true);
assert.equal(store.lockStatus, true);
store.initJSONSchemaData(schema);
store.setLockStatus(undefined);
assert.equal(changes.length, 5);
store.editJsonKey('1', 'renamed');
store.copyOptionItem('2', 0);
assert.equal(changes[5].propertyOrder[1], 'renamed');
assert.equal(changes[6].properties.status.options.length, 2);
store.schemaChange({ type: 'input' });
assert.equal(changes[7].type, 'input');

// 在独立实例中验证锁定后的逐行操作，每次有效增删只向宿主发送一次完整 Schema。
const selections = new Store();
const updates = [];
selections.initOnChange((data) => updates.push(data));
selections.setLockStatus(true);
selections.initJSONSchemaData(schema);
selections.addOptionItem('2', 0);
assert.deepEqual(updates[0].properties.status.options, [
  { label: '开启', value: 'on' },
  { label: '选项2', value: 'on_2' },
]);
selections.deleteOptionItem('2', 1);
selections.addEnumItem('3', 0);
assert.deepEqual(updates[2].properties.legacy.enum, ['a', 'enum_1']);
assert.deepEqual(updates[2].properties.legacy.enumextra, ['甲', '选项1']);
selections.deleteEnumItem('3', 1);
assert.equal(updates.length, 4);
assert.deepEqual(updates[3].properties, schema.properties);
for (const next of updates) {
  assert.deepEqual(next.propertyOrder, schema.propertyOrder);
  assert.deepEqual(
    Object.keys(next.properties),
    Object.keys(schema.properties),
  );
}

// 四种选择类型共用同一入口。缺省 options、删除最后一行、重新添加都不需要解除结构锁。
for (const type of ['select', 'radio', 'checkboxes', 'button-group-select']) {
  selections.initJSONSchemaData({ type, title: '选择' });
  const count = updates.length;
  selections.addOptionItem('');
  selections.deleteOptionItem('', 0);
  assert.deepEqual(selections.JSONSchemaObj.options, []);
  selections.addOptionItem('');
  assert.deepEqual(selections.JSONSchemaObj.options, [
    { label: '选项1', value: 'value1' },
  ]);
  selections.copyOptionItem('', 0);
  selections.changeType('', '', { type: 'input' }, { type });
  assert.equal(selections.JSONSchemaObj.type, type);
  assert.equal(updates.length, count + 3);
}

// 在数组 items 中连续插入、删除中间项和再次插入，不能因列表长度回退产生重复的值或文案。
selections.initJSONSchemaData({
  type: 'array',
  items: {
    type: 'select',
    options: [
      { label: '甲', value: 'a' },
      { label: '乙', value: 'b' },
      { label: '丙', value: 'c' },
    ],
  },
});
selections.addOptionItem('0', 0);
selections.deleteOptionItem('0', 2);
selections.addOptionItem('0', 1);
assert.deepEqual(selections.JSONSchemaObj.items.options, [
  { label: '甲', value: 'a' },
  { label: '选项4', value: 'c_4' },
  { label: '选项5', value: 'c_5' },
  { label: '丙', value: 'c' },
]);
