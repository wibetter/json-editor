const assert = require('node:assert/strict');
const { json2schema } = require('../packages/json-utils/src/function/json2schema');
const { schema2json } = require('../packages/json-utils/src/function/schema2json');
const { getJsonDataByKeyRoute } = require('../packages/json-utils/src/function/getJsonDataByKeyRoute');

for (const value of [false, 0, '', [], ['a', 'b'], [1, 2]]) {
  try {
    assert.deepEqual(schema2json(json2schema(value), value), value);
  } catch (error) {
    console.error('Schema round trip failed for', JSON.stringify(value), error.message);
    process.exitCode = 1;
  }
}
const data = { rows: [{ title: 'first' }, { title: 'second' }] };
assert.equal(getJsonDataByKeyRoute('rows-1-title', data), 'second');
const snapshot = getJsonDataByKeyRoute('rows-0', data, true);
snapshot.title = 'changed';
assert.equal(data.rows[0].title, 'first');

const multi = json2schema(['first', 'second']);
assert.equal(multi.type, 'select');
assert.equal(multi.multiple, true);
assert.deepEqual(multi.options.map(({ value }) => value), ['first', 'second']);
assert.equal(json2schema([]).type, 'array');
assert.equal(json2schema([1, 2]).items.type, 'number');

// Schema 保留变量目录，表单值仅包含源码；清空后重新初始化也应保留空字符串。
const formulaSchema = { type: 'input-formula', default: 'SUM(1, user.id)', variables: [] };
assert.equal(schema2json(formulaSchema), 'SUM(1, user.id)');
assert.equal(schema2json(formulaSchema, ''), '');
assert.deepEqual(schema2json({ type: 'array', items: formulaSchema }, ['price', '']), ['price', '']);

let unrelatedReads = 0;
const wide = { ...data, get unrelated() { unrelatedReads++; return { expensive: true }; } };
assert.equal(getJsonDataByKeyRoute('rows-1-title', wide, true), 'second');
assert.equal(unrelatedReads, 0);
assert.equal(getJsonDataByKeyRoute('missing', wide, true), undefined);
assert.notEqual(getJsonDataByKeyRoute('', wide, true), wide);

const {oldSchemaToNewSchema, oldSchemaToNewSchemaV1} = require('../packages/json-utils/src/function/oldSchemaToNewSchema');
for (const depth of [10, 100, 500, 5000]) {
  let schema = {type:'select', items:{enum:[0],enumextra:['zero']}};
  for (let i=0; i<depth; i++) schema = {type:'array', items:schema, default:[]};
  let result = oldSchemaToNewSchema(schema);
  for (let i=0; i<depth; i++) {
    assert.equal(result.default, undefined);
    result = result.items;
  }
  assert.deepEqual(result.options, [{label:'zero',value:0}]);
  assert.deepEqual(schema.default, []);
}
const legacy = {format:'object',description:'legacy',properties:{n:{type:'number'}}};
assert.deepEqual(oldSchemaToNewSchemaV1(legacy).propertyOrder, ['n']);
assert.equal(legacy.propertyOrder, undefined);

// 日期范围作为数组项时仍需复制完整对象，避免编辑后意外修改宿主传入的数据。
const calendar = { type: 'date-range' };
const prior = { rangeStart: '2026-01-01', rangeEnd: '2026-01-31', itemStyle: {borderWidth: 2} };
const migrated = schema2json({ type: 'array', items: calendar }, [prior]);
assert.deepEqual(migrated, [prior]);
assert.notEqual(migrated[0].itemStyle, prior.itemStyle);
assert.deepEqual(schema2json(calendar), {});

// 检查滑块初始化先保留零值，再依次回退到默认值或下界。
const opacity = {type: 'slider', minimum: 0, maximum: 1, step: 0.1, default: 0.5};
assert.equal(schema2json(opacity, 0), 0);
assert.equal(schema2json(opacity), 0.5);
assert.equal(schema2json({type: 'slider', minimum: -3}), -3);

const numeric = {key: 'value', value: 123, label: '数字', meta: {unit: '人'}};
const named = {key: 'name', value: 'name', label: '文本'};
const fieldPicker = {type: 'input-table', options: [numeric, named], default: numeric};
assert.deepEqual(schema2json(fieldPicker), numeric);
assert.notEqual(schema2json(fieldPicker).meta, numeric.meta);
assert.deepEqual(schema2json(fieldPicker, named), named);
assert.deepEqual(schema2json(fieldPicker, ''), '');
assert.equal(schema2json({type: 'input-table'}), undefined);
const multiPicker = {...fieldPicker, multiple: true};
assert.deepEqual(schema2json(multiPicker), [numeric]);
assert.deepEqual(schema2json(multiPicker, []), []);
assert.deepEqual(schema2json(multiPicker, [named, numeric, named]), [named, numeric]);
assert.deepEqual(schema2json(fieldPicker, [named, numeric]), named);
assert.deepEqual(schema2json({type: 'array', items: multiPicker}, [[named], []]), [[named], []]);
assert.deepEqual(schema2json({...fieldPicker, valueField: 'key'}, 'value'), numeric);
assert.deepEqual(schema2json(fieldPicker, 'retired'), {value: 'retired'});

// 默认值为数字时也要保留已有圆角的原始形状和单位。
const radius = {type:'border-radius', default: 0};
for (const value of [0, 5, '4px', '', {'top-left-border-radius': '3px', 'bottom-right-border-radius': 0}]) {
  assert.deepEqual(schema2json({type:'array', items:radius}, [value]), [value]);
}

// 同层配置组共用柱条对象，转换时保留未声明字段并跳过面板本身的键名。
const columnSchema = {type:'object', properties:{
  strokePanel:{type:'border', bindToParent:true}, borderRadius:radius,
  shadowPanel:{type:'background-shadow', styleMode:'chart', bindToParent:true},
}};
const originalColumn = {borderWidth:0, shadowOffsetX:-2, borderRadius:'2px', unlisted: {keep:true}};
assert.deepEqual(schema2json({type:'array', items:columnSchema}, [originalColumn]), [originalColumn]);
assert.deepEqual(schema2json(columnSchema), {borderRadius:0});

const flex = { type: 'flex-style', default: { justifyContent: 'center' } };
assert.deepEqual(schema2json(flex), {
  flexDirection: 'row', justifyContent: 'center', alignItems: 'stretch',
});
const previousLayout = { alignItems: 'baseline', gap: 12, extra: { hidden: true } };
const [layout] = schema2json({ type: 'array', items: flex }, [previousLayout]);
assert.deepEqual(layout, {
  flexDirection: 'row', justifyContent: 'center', ...previousLayout,
});
assert.notEqual(layout.extra, previousLayout.extra);
