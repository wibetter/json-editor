const assert = require('node:assert/strict');
const Store = require('../packages/json-schema-editor/src/store/JSONSchemaStore').default;
const store = new Store();
assert.equal('SchemaTypeList' in store, false);
assert.equal('initSchemaTypeList' in store, false);
// 设计器接收当前格式的 Schema 时，应保留对象默认值，包括没有编辑时间的手写配置。
const group = { type: 'object', properties: { name: { type: 'input' } }, propertyOrder: ['name'], default: { name: 'demo' } };
for (const schema of [group, { ...group, lastUpdateTime: 1 }]) {
  store.initJSONSchemaData(schema);
  assert.deepEqual(store.JSONSchemaObj, schema);
}
const callbacks = [];
store.initOnChange((schema) => callbacks.push(schema));
store.schemaChange({ type: 'object', properties: {}, propertyOrder: [] });
assert.equal(callbacks.length, 1);
assert.equal(callbacks[0].type, 'object');
const replacement = { type: 'object', properties: { label: { type: 'input' } }, propertyOrder: ['label'] };
store.initJSONSchemaData(replacement);
assert.deepEqual(store.JSONSchemaObj.propertyOrder, ['label']);
assert.equal(callbacks.length, 1);
const fixed = { id: 'doc', lastUpdateTime: 123, type: 'object', properties: {}, propertyOrder: [] };
store.initJSONSchemaData(fixed);
store.initJSONSchemaData({ ...fixed, title: 'changed' });
assert.equal(store.JSONSchemaObj.title, 'changed');
store.initOnChange(undefined);
store.jsonSchemaChange();
assert.equal(callbacks.length, 1);
const tree = {
  type: 'object', lastUpdateTime: 1, propertyOrder: ['a', 'group', 'z'],
  properties: { a: { type:'input' }, group: {type:'object',propertyOrder:['b'],properties:{b:{type:'input'}}}, z:{type:'input'} },
};
store.initJSONSchemaData(tree);
let moves = 0;
store.initOnChange(() => { moves++; });
const unchanged = store.jsonSchema.properties.z;
assert.equal(store.moveField('1','1-0',false),false);
assert.equal(store.moveField('0','1-0',true),true);
assert.deepEqual(store.JSONSchemaObj.properties.group.propertyOrder,['a','b']);
assert.deepEqual(store.JSONSchemaObj.propertyOrder,['group','z']);
assert.equal(store.jsonSchema.properties.z,unchanged);
assert.equal(store.moveField('0-0','0-1',false),true);
assert.deepEqual(store.JSONSchemaObj.properties.group.propertyOrder,['b','a']);
assert.equal(moves,2);

// 重命名和属性更新不复制未改动的子树。传入的补丁与独立字段副本不能联动。
const editing = new Store();
editing.initJSONSchemaData(tree);
const originalGroup = editing.jsonSchema.properties.group;
const originalChild = originalGroup.properties.b;
editing.editJsonKey('1', 'panel');
assert.equal(editing.jsonSchema.properties.panel, originalGroup);
const stylePatch = {style: {padding: {top: 8}}};
editing.editSchemaData('1', 'panel', stylePatch);
assert.equal(editing.jsonSchema.properties.panel.properties.b, originalChild);
stylePatch.style.padding.top = 15;
assert.equal(editing.jsonSchema.properties.panel.style.padding.top, 8);
const detached = editing.getSchemaByIndexRoute('1');
editing.insertJsonData('1', 'copy', detached);
editing.editSchemaData('2-0','b',{title:'副本'});
assert.equal(editing.JSONSchemaObj.properties.copy.properties.b.title,'副本');
assert.equal(originalChild.title, undefined);
assert.equal(tree.properties.group.properties.b.title, undefined);

// 默认公式可以配置在数组的 items 或独立根字段上。
const formula = { type: 'input-formula', default: 'SUM(1, user.id)' };
const variables = [{ label: '人员', children: [{ label: 'ID', value: 'user.id' }] }];
store.initJSONSchemaData({ type: 'array', items: formula });
store.editSchemaData('0', 'items', { default: 'SUM(2, user.id)' });
assert.equal(store.JSONSchemaObj.items.default, 'SUM(2, user.id)');
store.initJSONSchemaData(formula);
store.editSchemaData('', '', { default: 'SUM(3, user.id)' });
assert.equal(store.JSONSchemaObj.default, 'SUM(3, user.id)');

// 显隐变量来自当前节点的直接父级，而不是根对象或高级配置表单。
const { getVisibilityVariables } = require('../packages/json-schema-editor/src/utils/visibilityVariables');
const { buildPropsSchema } = require('../packages/json-schema-editor/src/core/schema');
const { autorun } = require('mobx');
assert.equal(buildPropsSchema().properties.onShow.type, 'input-formula');
const visibilitySchema = {
  type: 'object', lastUpdateTime: 1,
  propertyOrder: ['price', 'rows', 'group'],
  properties: {
    price: { type: 'number', title: '全局价格' },
    rows: { type: 'array', items: {
      type: 'object', propertyOrder: ['price', 'total'],
      properties: {
        price: { type: 'number', title: '行内价格' },
        total: { type: 'input-formula', title: '总价', variables },
      },
    } },
    group: { type: 'object', properties: {
      enabled: { type: 'boolean' },
      name: { type: 'input', title: '名称' },
    } },
  },
};
const originalSchema = JSON.stringify(visibilitySchema);
const rowVariables = getVisibilityVariables(visibilitySchema, '1-0-1');
assert.deepEqual(rowVariables, [
  { label: '行内价格', value: 'price', tag: 'number' },
  { label: '总价', value: 'total', tag: 'self' },
]);
assert.deepEqual(getVisibilityVariables(visibilitySchema, '2-1'), [
  { label: 'enabled', value: 'enabled', tag: 'boolean' },
  { label: '名称', value: 'name', tag: 'self' },
]);
assert.equal(getVisibilityVariables(visibilitySchema, '1')[1].tag, 'self');
assert.deepEqual(getVisibilityVariables(visibilitySchema, ''), []);
assert.deepEqual(getVisibilityVariables(visibilitySchema, '1-0'), []);
assert.equal(JSON.stringify(visibilitySchema), originalSchema);

// 排序表缺项、重复或含有过期 key 时，不丢失实际字段；self 仍按树中的位置识别。
assert.deepEqual(getVisibilityVariables({
  type: 'object', propertyOrder: ['missing', 'b', 'b'],
  properties: { a: { type: 'input' }, b: { type: 'number' } },
}, '1'), [
  { label: 'b', value: 'b', tag: 'self' },
  { label: 'a', value: 'a', tag: 'input' },
]);

// 直接读取 observable schema 后，兄弟节点改标题会触发重算；节点跨层移动后重新定位父级。
store.initJSONSchemaData(visibilitySchema);
let observedVariables;
const dispose = autorun(() => {
  observedVariables = getVisibilityVariables(store.jsonSchema, '1-0-1');
});
store.editSchemaData('1-0-0', 'price', { title: '更新的行内价格' });
assert.equal(observedVariables[0].label, '更新的行内价格');
dispose();
assert.equal(store.moveField('1-0-1', '0', false), true);
assert.deepEqual(getVisibilityVariables(store.jsonSchema, '1').map(({ value, tag }) => [value, tag]), [
  ['price', 'number'], ['total', 'self'], ['rows', 'array'], ['group', 'object'],
]);
assert.deepEqual(store.JSONSchemaObj.properties.total.variables, variables);
// 设计器的“排序”操作应把滑块放在数字组、日期范围放在时间组，并保持组内的相对顺序。
const orderedFields = {stroke: {type:'border'}, range: {type:'date-range'}, date: {type:'date'}, opacity: {type:'slider'}, count: {type:'number'}};
store.initJSONSchemaData({type:'object', properties:orderedFields, propertyOrder:Object.keys(orderedFields)});
store.childElemSort('');
assert.deepEqual(store.JSONSchemaObj.propertyOrder, ['opacity', 'count', 'range', 'date', 'stroke']);

// 设计器只提供字段展示和内置动作开关。新建字段和高级配置均不包含目录、默认事件或只读开关。
require('../packages/json-schema-editor/src/customSchema');
const { schemaRegistry } = require('../packages/json-schema-editor/src/core/registry');
const eventDescriptor = schemaRegistry.get('event-action');
assert.equal(eventDescriptor.defaultSchema.type, 'event-action');
for (const name of ['events', 'variables', 'components', 'actions', 'cmpActions', 'default', 'readOnly']) {
  assert.equal(name in eventDescriptor.defaultSchema, false, name);
  assert.equal(name in eventDescriptor.propsSchema.properties, false, name);
  assert.equal(eventDescriptor.propsSchema.propertyOrder.includes(name), false, name);
}
assert.equal(eventDescriptor.propsSchema.properties.includeDefaultActions.type, 'boolean');

const validSchema = store.JSONSchemaObj;
store.schemaChange({type:'object',properties:{},propertyOrder:['missing']});
assert.deepEqual(store.JSONSchemaObj,validSchema);

schemaRegistry.register({type:'object',isContainer:true});
store.initJSONSchemaData({type:'object',properties:{},propertyOrder:[]});
store.setLockStatus(true);
store.addChildJson('');
assert.equal(store.JSONSchemaObj.propertyOrder.length,0);
store.setLockStatus(false);
store.addChildJson('');
assert.equal(store.JSONSchemaObj.propertyOrder.length,1);

for (const value of [1,'1',false,{a:1},[1]]) {
  store.initJSONSchemaData({type:'select',options:[{value,label:'x'}]});
  const before = callbacks.length;
  store.updateOptionValue('',0,value);
  assert.equal(callbacks.length,before);
  assert.deepEqual(store.JSONSchemaObj.options[0].value,value);
}
