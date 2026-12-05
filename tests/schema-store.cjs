const assert = require('node:assert/strict');
const Store = require('../packages/json-schema-editor/src/store/JSONSchemaStore').default;
const store = new Store();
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

// 公式可作为数组的 items，也可作为独立根字段。高级配置应写回相应节点。
const formula = { type: 'input-formula', default: 'SUM(1, user.id)' };
const variables = [{ label: '人员', children: [{ label: 'ID', value: 'user.id' }] }];
store.initJSONSchemaData({ type: 'array', items: formula });
store.editSchemaData('0', 'items', { variables });
assert.deepEqual(store.JSONSchemaObj.items.variables, variables);
store.initJSONSchemaData(formula);
store.editSchemaData('', '', { variables });
assert.deepEqual(store.JSONSchemaObj.variables, variables);

// 设计器的“排序”操作应把滑块放在数字组、日期范围放在时间组，并保持组内的相对顺序。
const orderedFields = {stroke: {type:'border'}, range: {type:'date-range'}, date: {type:'date'}, opacity: {type:'slider'}, count: {type:'number'}};
store.initJSONSchemaData({type:'object', properties:orderedFields, propertyOrder:Object.keys(orderedFields)});
store.childElemSort('');
assert.deepEqual(store.JSONSchemaObj.propertyOrder, ['opacity', 'count', 'range', 'date', 'stroke']);
