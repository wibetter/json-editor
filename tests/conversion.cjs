const assert = require('node:assert/strict');
const { json2schema } = require('../packages/json-utils/src/function/json2schema');
const { schema2json } = require('../packages/json-utils/src/function/schema2json');
const { readThemeBorder, themeBorderValue } = require('../packages/json-utils/src/function/themeBorder');
const { getJsonDataByKeyRoute } = require('../packages/json-utils/src/function/getJsonDataByKeyRoute');
const { getSchemaVariables } = require('../packages/json-utils/src/function/getSchemaVariables');

// 插件暂时缺失时也要保留已有数据，不能让旧的字符串默认值覆盖对象或数组。
const pluginField = { type: 'MyPicker', default: '' };
const pluginValues = [{ color: { rgb: [1, 2, 3] } }, ['red'], false, 0, null];
assert.deepEqual(
  schema2json({ type: 'array', items: pluginField }, pluginValues),
  pluginValues,
);
assert.equal(schema2json(pluginField), '');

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
const peerFields = json2schema([{ left: 'a', right: 'b' }, { left: 'c', right: 'd' }]);
assert.equal(peerFields.type, 'array');
peerFields.items.properties.left.title = '仅修改一个字段';
assert.notEqual(peerFields.items.properties.right.title, '仅修改一个字段');
assert.notEqual(json2schema('a').title, '仅修改一个字段');
assert.equal(json2schema([{x: [1]}, {x: ['a']}]).jsonKind, 'array');
assert.equal(json2schema([1, 2]).items.type, 'number');

// 普通对象即使带有成对的业务字段，也应逐项推断并原样回写。
for (const value of [
  { data: { count: 3 }, filter: 'active' },
  { data: '/orders', filter: 'pending' },
  { trigger: 'select', eventData: { id: 1 } },
  { register: 'save', actionFunc: 'submit' },
]) {
  const schema = json2schema(value);
  assert.equal(schema.type, 'object');
  assert.deepEqual(Object.keys(schema.properties), Object.keys(value));
  assert.deepEqual(schema2json(schema, value), value);
}
assert.equal(schema2json({ type: 'input', default: '0' }, ''), '');

// 事件表仅从传入数据读取。缺失、清空及格式错误都不能恢复旧 Schema 里的规则。
const { getExpectType } = require('../packages/json-utils/src/function/getExpectType');
const { isContainerSchema } = require('../packages/json-utils/src/utils/jsonSchema');
const { initEventActionData } = require('../packages/json-utils/src/data/initSchemaEntity/EventAction');
assert.equal('default' in initEventActionData, false);
const eventField = { type: 'event-action', default: { init: { actions: [] } } };
assert.equal(getExpectType(eventField.type), 'object');
assert.equal(isContainerSchema(eventField), false);
assert.deepEqual(schema2json(eventField), {});
assert.deepEqual(schema2json(eventField, {}), {});
assert.deepEqual(schema2json(eventField, []), {});
// 即使两行复用同一份初始数据，修改其中一行也不能影响另一行或原对象。
const savedRow = {onEvent:{click:{actions:[{actionType:'show', componentId:'chart'}]}}};
const eventRows = schema2json({type:'array', items:{type:'object', properties:{onEvent:eventField}}}, [savedRow,savedRow,{}]);
assert.deepEqual(eventRows[2], {onEvent:{}});
eventRows[0].onEvent.click.actions[0].componentId = 'other';
assert.equal(eventRows[1].onEvent.click.actions[0].componentId, 'chart');
assert.equal(savedRow.onEvent.click.actions[0].componentId, 'chart');

// Schema 保留变量目录，表单值仅包含源码；清空后重新初始化也应保留空字符串。
const formulaSchema = { type: 'input-formula', default: 'SUM(1, user.id)', variables: [] };
assert.equal(schema2json(formulaSchema), 'SUM(1, user.id)');
assert.equal(schema2json(formulaSchema, ''), '');
assert.deepEqual(schema2json({ type: 'array', items: formulaSchema }, ['price', '']), ['price', '']);

// 当前公式不出现在自己的变量列表，第一项的数值索引 0 也能正确识别。
const formulaRow = {
  type: 'object',
  propertyOrder: ['total', 'count', 'count', 'missing'],
  properties: {
    price: { type: 'number', title: '行内单价' },
    total: formulaSchema,
    count: { type: 'number' },
  },
};
const siblings = [
  { label: 'count', value: 'count', tag: 'number' },
  { label: '行内单价', value: 'price', tag: 'number' },
];
assert.deepEqual(getSchemaVariables(formulaRow, 0), siblings);
const listSchema = { type: 'array', items: formulaRow };
assert.deepEqual(getSchemaVariables(listSchema, '0-0'), siblings);
assert.deepEqual(getSchemaVariables(listSchema, '0'), []);
assert.deepEqual(getSchemaVariables(formulaSchema, ''), []);
assert.deepEqual(formulaSchema.variables, []);

let unrelatedReads = 0;
const wide = { ...data, get unrelated() { unrelatedReads++; return { expensive: true }; } };
assert.equal(getJsonDataByKeyRoute('rows-1-title', wide, true), 'second');
assert.equal(unrelatedReads, 0);
assert.equal(getJsonDataByKeyRoute('missing', wide, true), undefined);
assert.notEqual(getJsonDataByKeyRoute('', wide, true), wide);

// 移除迁移 API 后，现行 Schema 仍可补全嵌套顺序，并保持插件字段和显式顺序。
const utils = require('../packages/json-utils/src/main');
for (const name of ['oldSchemaToNewSchema', 'oldSchemaToNewSchemaV1', 'migrateTemplate']) {
  assert.equal(name in utils, false);
}
assert.equal(utils.schema2json, schema2json);
assert.equal(utils.json2schema, json2schema);
const unordered = {
  type: 'object',
  properties: {
    title: {type: 'input'},
    items: {type: 'array', items: {type: 'object', properties: {
      pick: {type: 'select', options: [{label: '零', value: 0}]},
    }}},
  },
  propertyOrder: ['items', 'title'],
};
const normalizedSchema = utils.normalizeSchema(unordered);
assert.deepEqual(normalizedSchema.propertyOrder, ['items', 'title']);
assert.deepEqual(normalizedSchema.properties.items.items.propertyOrder, ['pick']);
assert.equal(unordered.properties.items.items.propertyOrder, undefined);
assert.equal(utils.schemaError(normalizedSchema), undefined);
assert.equal(utils.normalizeSchema({format: 'object'}).type, undefined);

const lengthField = utils.TypeDataList.quantity;
assert.equal(utils.isQuantity('px'), true);
assert.equal(utils.isQuantity('percent'), false);
assert.equal(schema2json(lengthField, '0%'), '0%');
assert.equal(schema2json(lengthField, {unit: 5, quantity: 'rem'}), '50px');

const specialKey = 'value-~1';
const encoded = utils.fieldSegment(specialKey);
const specialSchema = {type:'object',properties:{[specialKey]:{type:'number'}}};
assert.equal(utils.indexRoute2keyRoute('0', specialSchema), encoded);
assert.equal(utils.keyRoute2indexRoute(encoded, specialSchema), '0');
assert.equal(getJsonDataByKeyRoute(encoded, {[specialKey]: 0}), 0);
assert.equal(getJsonDataByKeyRoute('a-b', {'a-b': 1}), undefined);
assert.equal(getJsonDataByKeyRoute('a-b', {'a-b': 1, a: { b: 2 }}), 2);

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
const multiPicker = {...fieldPicker, default: [numeric], multiple: true};
assert.deepEqual(schema2json(multiPicker), [numeric]);
assert.deepEqual(schema2json(multiPicker, []), []);
assert.deepEqual(schema2json(multiPicker, [named, numeric, named]), [named, numeric]);
assert.equal(schema2json(fieldPicker, [named, numeric]), '');
assert.deepEqual(schema2json(multiPicker, named), []);
assert.notEqual(schema2json(multiPicker, [numeric])[0].meta, numeric.meta);
const typedRows = [{key: 0}, {key: '0'}, {key: false}];
assert.deepEqual(schema2json(multiPicker, [...typedRows, 0, false, {key: 0}]), typedRows);
assert.deepEqual(schema2json({type: 'array', items: multiPicker}, [[named], []]), [[named], []]);
assert.equal(schema2json({...fieldPicker, valueField: 'key'}, 'value'), '');
assert.equal(schema2json(fieldPicker, 'retired'), '');
assert.deepEqual(schema2json(fieldPicker, {key:'retired', label:'已下架'}), {key:'retired', label:'已下架'});

// 默认值为数字时也要保留已有圆角的原始形状和单位。
const radius = {type:'border-radius', default: 0};
for (const value of [0, 5, '4px', '', {'top-left-border-radius': '3px', 'bottom-right-border-radius': 0}]) {
  assert.deepEqual(schema2json({type:'array', items:radius}, [value]), [value]);
}

// 默认值、已有值和单边操作共用同一套 CSS 格式。
const frame = {type: 'border', borderMode: 'theme'};
const line = '2px dashed rgb(201,127,127)';
const fourSides = {
  borderTop: line, borderRight: line, borderBottom: line, borderLeft: line,
  extra: {keep: true},
};
const merged = schema2json(frame, fourSides);
assert.deepEqual(merged, {border: line, extra: {keep: true}});
assert.deepEqual(schema2json({...frame, default: fourSides}), merged);
assert.notEqual(merged.extra, fourSides.extra);
assert.equal(fourSides.borderTop, line);
const stroke = {borderWidth: 2, borderType: 'dashed', borderColor: 'rgb(201,127,127)'};
assert.deepEqual(schema2json({type: 'border'}, stroke), stroke);
const split = themeBorderValue(merged, {side: 'left', key: 'width', value: 0});
assert.deepEqual(split, {
  extra: {keep: true}, borderTop: line, borderRight: line, borderBottom: line,
  borderLeft: '0 dashed rgb(201,127,127)',
});
assert.deepEqual(readThemeBorder(split, 'all'), {style: 'dashed', color: 'rgb(201,127,127)'});
assert.equal(readThemeBorder(split, 'left').width, '0');
assert.deepEqual(themeBorderValue(split, {side: 'left', key: 'width', value: 2}), merged);
assert.deepEqual(themeBorderValue(merged, {side: 'all', key: 'color'}), {
  border: '2px dashed', extra: {keep: true},
});
assert.deepEqual(themeBorderValue({borderBottom: 'solid'}, {side: 'bottom', key: 'style'}), {});
const color = 'rgb(201, 127, 127)';
const width = 'calc(1px + var(--offset, 2px))';
const custom = schema2json(frame, {borderWidth: width, borderStyle: 'solid', borderColor: color});
assert.deepEqual(custom, {border: [width, 'solid', color].join(' ')});
assert.deepEqual(readThemeBorder(custom, 'right'), {width, style: 'solid', color});
assert.deepEqual(schema2json(frame, {'border-width': '1px 2px', 'border-left-width': '3px'}), {
  borderTop: '1px', borderRight: '2px', borderBottom: '1px', borderLeft: '3px',
});
assert.deepEqual(schema2json(frame, {
  borderWidth: '2px', borderStyle: 'solid', borderColor: 'red',
  borderTop: '3px dashed blue', borderRightColor: 'green',
}), {
  borderTop: '3px dashed blue', borderRight: '2px solid green',
  borderBottom: '2px solid red', borderLeft: '2px solid red',
});
assert.deepEqual(schema2json(frame, {borderLeft: '1px solid red', border: line}), {border: line});
const background = {background: '#fff', boxShadow: 'none'};
assert.deepEqual(schema2json({type: 'background-style', default: background}), background);
assert.deepEqual(schema2json({type: 'background-style'}), {});

// CSS 是单个字段的完整样式对象，已有值（包括清空后的 {}）优先于默认值。
const cssField = { type: 'css-code', default: { root: { color: '#333' } } };
const savedCss = { '.title': { 'font-size': '16px', '&:hover': { color: 'red' } } };
assert.equal(getExpectType(cssField.type), 'object');
assert.deepEqual(schema2json({ type: 'css-code' }), {});
assert.deepEqual(schema2json(cssField, {}), {});
assert.deepEqual(schema2json(cssField, []), cssField.default);
const styles = schema2json({ type: 'array', items: cssField }, [savedCss, undefined]);
assert.deepEqual(styles, [savedCss, cssField.default]);
assert.notEqual(styles[0]['.title'], savedCss['.title']);
assert.notEqual(styles[1].root, cssField.default.root);

// 同层配置组共用柱条对象，转换时保留未声明字段并跳过面板本身的键名。
const columnSchema = {type:'object', properties:{
  strokePanel:{type:'border', bindToParent:true}, borderRadius:radius,
  shadowPanel:{type:'background-style', styleMode:'chart', bindToParent:true},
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

// 只传 JSON 时，取色器输出仍能还原为颜色控件。其他类型的 CSS 变量保持文本。
for (const value of [
  'var(--brand-color)',
  'var(--brand-color-tint-light)',
  'var(--color-text-title)',
  'var(--color-bg-success)',
  'rgba(255,0,0,0.5)',
  '#Aa33FF',
  'transparent',
]) {
  const schema = json2schema(value);
  assert.equal(schema.type, 'color', value);
  assert.equal(schema2json(schema, value), value);
}
for (const value of [
  'var(--spacing)',
  'var(--brand-color-rgb)',
  'rgb(300,0,0)',
  'rgba(0,0,0,2)',
]) {
  assert.notEqual(json2schema(value).type, 'color', value);
}
for (const type of ['border', 'border-style']) {
  const border = { type, borderMode: 'theme' };
  const data = {
    borderWidth: 1,
    borderStyle: 'solid',
    borderColor: 'var(--brand-color)',
  };
  const normalized = schema2json(border, data);
  assert.deepEqual(normalized, { border: '1px solid var(--brand-color)' });
  assert.equal(readThemeBorder(normalized, 'left').color, 'var(--brand-color)');
  const column = {
    type: 'object',
    properties: { stroke: { type, bindToParent: true } },
  };
  assert.deepEqual(schema2json(column, data), data);
}

for (const value of [{limit:50},[2,3],null,false,0,'true','']) {
  assert.deepEqual(schema2json({type:'json',default:'{}'},value),value);
}
assert.deepEqual(schema2json({type:'json',default:'[1]'}),[1]);
assert.deepEqual(schema2json({type:'json',jsonKind:'array'},{}),[]);

const inferred = json2schema({name:'张三',on:false,rows:[{meta:{note:'a'}}]});
assert.deepEqual(inferred.propertyOrder,['name','on','rows']);
assert.deepEqual(inferred.properties.rows.items.propertyOrder,['meta']);
assert.deepEqual(inferred.properties.rows.items.properties.meta.propertyOrder,['note']);

for (const sample of [[{a:1},{b:2}],['abc',1],[null,{}],{asText:'true',empty:null,raw:'{"x":1}'},{quantity:'px',unit:2},[{a:1},{a:2,b:true}]]) {
  assert.deepEqual(schema2json(json2schema(sample),sample),sample);
}

const {schemaError} = require('../packages/json-utils/src/utils/jsonSchema');
for (const [order,pattern] of [[['missing'],/missing/],[['a','a'],/重复/],[[],/遗漏/]]) {
  assert.match(schemaError({type:'object',properties:{a:{type:'input'}},propertyOrder:order}),pattern);
}
assert.match(schemaError({type:'array',items:{type:'array'}}),/items.items/);

// 多个独立配置项可以写入同一路径下的不同值，级联选择回填保留已保存的路径数组。
{
  const model = { type: 'object', properties: {
    region: { type: 'cascader', name: 'filters.region', default: 'a' },
    title: { type: 'input', name: 'filters.title', default: '名称' },
    count: { type: 'number', name: 'rows.0.count', default: 1 },
  } };
  const data = { filters: { region: ['杭州', '西湖'], extra: true }, rows: [{ count: 0 }, { count: 3 }] };
  const result = schema2json(model, data);
  assert.deepEqual(result, { filters: { ...data.filters, title: '名称' }, rows: data.rows });
  assert.deepEqual(schema2json(model, result), result);
}

const nestedDefaults = {type:'array', items:{type:'array', items:{type:'number'}}};
const firstList = schema2json(nestedDefaults);
assert.equal(JSON.stringify(firstList), '[[]]');
firstList[0].push(1);
assert.deepEqual(schema2json(nestedDefaults), [[]]);

for (const type of ['object','json','PluginValue','select']) {
  const source = Object.freeze({nested:Object.freeze({text:'before'})});
  const frozen = Object.freeze({type,default:source});
  const copy = schema2json(frozen);
  copy.nested.text = 'changed';
  assert.equal(source.nested.text,'before');
  assert.equal(schema2json(frozen).nested.text,'before');
}

const labeledValue = {label:'Hello',value:{id:1}};
for (const value of [labeledValue,[labeledValue]]) {
  assert.deepEqual(schema2json({type:'select',withLabel:true,default:''},value),value);
}

const {getSchemaByKeyRoute} = require('../packages/json-utils/src/function/getSchemaByKeyRoute');
const {getSchemaByIndexRoute} = require('../packages/json-utils/src/function/getSchemaByIndexRoute');
const {getCurPosition} = require('../packages/json-utils/src/utils/jsonSchema');
const nestedList = {type:'object',properties:{rows:{type:'array',items:{type:'array',items:{type:'input'}}}}};
for(const path of [0,'0']) assert.equal(getSchemaByIndexRoute(path,nestedList).type,'array');
for(const path of ['rows-0-4','rows-items-items']) assert.equal(getSchemaByKeyRoute(path,nestedList).type,'input');
assert.equal(getSchemaByIndexRoute('0-1',nestedList),undefined);
assert.equal(getSchemaByKeyRoute('rows-wrong',nestedList),undefined);
assert.equal(getCurPosition('0-9','1-0'),'before');
assert.equal(getCurPosition('1-0','1'),'after');

let otherReads = 0;
const sparse = {type:'object',propertyOrder:['first','second'],properties:{first:{type:'input'},get second(){otherReads++;return {type:'number'};}}};
getSchemaByIndexRoute(0,sparse,true).type='changed';
getSchemaByKeyRoute('first',sparse,true).type='changed';
assert.equal(sparse.properties.first.type,'input');
assert.equal(otherReads,0);

const {TypeDataList} = require('../packages/json-utils/src/data/TypeDataList');
const templateV7 = JSON.parse(JSON.stringify(TypeDataList.jsonschema));
assert.equal(templateV7.properties.data.type,'object');
templateV7.properties.data.type='data';
assert.equal(utils.normalizeSchema(templateV7).properties.data.type, 'data');
assert.equal(schema2json(templateV7).data, undefined);
assert.deepEqual(schema2json(TypeDataList.jsonschema).data, {c:''});
assert.equal(templateV7.properties.data.type,'data');
assert.deepEqual(schema2json({type:'data'}, {custom:1}),{custom:1});
