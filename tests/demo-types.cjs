const assert = require('node:assert/strict');
const { schemaError, schema2json } = require('@wibetter/json-utils');
const { schemaData: initialSchema } = require('../demo/chartComp/schemaData');
const { jsonData: initialJsonData } = require('../demo/chartComp/jsonData');
const { chartModel } = require('../demo/chartComp/chartModel');

// 从设计器的实际注册入口读取类型，Node 测试只加载字段描述，跳过需要浏览器的编辑器视图。
require.extensions['.scss'] = require.extensions['.css'] = () => {};
require.cache[require.resolve('@wibetter/json-editor')] = { exports: {} };
require('../packages/json-schema-editor/src/schema');
const {
  schemaRegistry,
} = require('../packages/json-schema-editor/src/core/registry');

assert.equal(
  schemaError(initialSchema, (type) => schemaRegistry.has(type)),
  undefined,
);

// 仅遍历表单会展示的节点。API 内部的请求头、尺寸内部的单位等不能代替独立字段示例。
const types = new Set();
function visit(field) {
  types.add(field.type);
  if (field.type === 'object') {
    assert.deepEqual(field.propertyOrder, Object.keys(field.properties));
    for (const key of field.propertyOrder) visit(field.properties[key]);
  }
  if (field.type === 'array') visit(field.items);
}

for (const key of initialSchema.propertyOrder) {
  const group = initialSchema.properties[key];
  assert.equal(group.type, 'object');
  for (const name of group.propertyOrder) visit(group.properties[name]);
}
assert.deepEqual([...types].sort(), schemaRegistry.getAllTypes().sort());

// Tree 改用 treeData 后，根节点仍不占一行，展开键与拖拽路径要对应到同一字段。
{
  const React = require('react');
  const { Tree } = require('antd');
  const Store = require('../packages/json-schema-editor/src/store/JSONSchemaStore').default;
  const Designer = require('../packages/json-schema-editor/src/components/JSONSchemaEditor').default;
  const schemaStore = new Store();
  const data = {
    type: 'object',
    properties: {
      group: { type: 'object', properties: { title: { type: 'input' } } },
      unit: schemaRegistry.getDefaultSchema('quantity'),
    },
  };
  const editor = new Designer({ schemaStore, data });
  const tree = React.Children.toArray(editor.render().props.children)
    .find(node => node.type === Tree).props;
  const [group, unit] = tree.treeData;
  assert.deepEqual(tree.defaultExpandedKeys, [group.key, unit.key]);
  assert.equal(group.children[0]['data-json-key'], 'title');
  assert.equal(group.children[0]['data-index-route'], '0-0');
  assert.equal(unit.children[1].disabled, true);
  assert.equal(tree.allowDrop({ dropNode: unit.children[1] }), false);
  assert.equal(tree.allowDrop({ dropNode: group.children[0] }), true);
  assert.equal(unit.children[1].title.props.indexRoute, '1-1');
}

// 所有内置类型都能从齿轮面板独立编辑三个样式区域。其他 JSON 配置仍按原类型编辑。
for (const { type, defaultSchema, propsSchema, showAdvanceBtn } of schemaRegistry.getAll()) {
  assert.notEqual(showAdvanceBtn, false, type);
  const path = propsSchema.properties.name;
  assert.equal(path.type, 'input', type);
  assert.equal(path.isDataPath, true, type);
  assert.equal(path.title, 'name', type);
  // 只检查提示中的关键说明，避免文案润色导致发布校验失败。
  assert.match(path.description, /user\.profile\.title/, type);
  assert.match(path.description, /不能包含连字符/, type);
  assert.match(path.description, /(?:未填写|留空).*key/, type);
  assert.equal(propsSchema.propertyOrder.filter(key => key === 'name').length, 1);
  // 每个类型在多层对象内绑定到根路径，默认值和回填均沿用该类型的转换规则。
  const model = { type: 'object', properties: {
    group: { type: 'object', properties: {
      slot: { ...defaultSchema, name: 'payload.config.value' },
    } },
  } };
  const value = schema2json(defaultSchema);
  const expected = { group: {}, payload: { config: { value } } };
  assert.deepEqual(schema2json(model), expected, type);
  assert.deepEqual(schema2json(model, expected), expected, type);
  for (const key of ['style', 'titleStyle', 'contentStyle']) {
    assert.equal(propsSchema.properties[key].type, 'css-code', type + '.' + key);
    assert.equal(propsSchema.propertyOrder.filter(name => name === key).length, 1);
  }
}
const inputPanel = schemaRegistry.get('input').propsSchema;
assert.equal(inputPanel.properties.options.type, 'json');
const objectPanel = schemaRegistry.get('object').propsSchema;
assert.equal(objectPanel.properties.grouped.type, 'boolean');
assert.equal(objectPanel.properties.grouped.title, '折叠分组模式');
assert.ok(objectPanel.propertyOrder.includes('grouped'));
assert.equal(schema2json(objectPanel, {}).grouped, false);
assert.equal(schema2json(objectPanel, { grouped: true }).grouped, true);
assert.equal(
  schemaRegistry.get('array').propsSchema.properties.grouped,
  undefined,
);
const { preserveStyleNumbers } = require('../packages/json-schema-editor/src/core/schema');
const previous = { fontSize: 23, fontWeight: 500, padding: 8 };
const edited = { fontSize: '23', fontWeight: '600', color: 'blue' };
assert.deepEqual(preserveStyleNumbers('titleStyle', previous, edited), {
  fontSize: 23, fontWeight: '600', color: 'blue',
});
assert.deepEqual(preserveStyleNumbers('style', previous, {}), {});
assert.equal(preserveStyleNumbers('default', previous, edited), edited);
const customStyles = {
  style: { root: { padding: '8px' } },
  titleStyle: { fontWeight: 600, '.title-text': { color: 'red' } },
  contentStyle: { 'input, textarea': { 'border-color': '#2451aa' } },
};
const advanced = schema2json(inputPanel, customStyles);
for (const key of Object.keys(customStyles)) assert.deepEqual(advanced[key], customStyles[key]);
assert.equal(schema2json({ type: 'input', default: '标题', ...customStyles }), '标题');

// 高级面板可能早于树节点重新渲染。连续输入时即使父组件尚未更新 props，
// 传给内嵌 JSONEditor 的样式也不能从新值回退到旧值。
{
  const Store = require('../packages/json-schema-editor/src/store/JSONSchemaStore').default;
  const AdvanceConfig = require('../packages/json-schema-editor/src/components/AdvanceConfig').default;
  const schemaStore = new Store();
  schemaStore.initJSONSchemaData({
    type: 'object',
    propertyOrder: ['name'],
    properties: { name: { type: 'input', title: '名称' } },
  });
  const panel = new AdvanceConfig({ schemaStore, jsonKey: 'name', indexRoute: '0' });
  const form = () => panel.render().props.children.props;
  for (const [name, expected] of [
    ['payload.detail.title', 'payload.detail.title'],
    ['bad-key.title', 'payload.detail.title'],
    ['', ''],
  ]) {
    const { schemaData, jsonData, onChange } = form();
    onChange({ ...schema2json(schemaData, jsonData), name });
    assert.equal(form().jsonData.name, expected);
  }
  for (const key of ['style', 'titleStyle', 'contentStyle']) {
    for (const color of ['', 'b', 'blue']) {
      const { jsonData, schemaData, onChange } = form();
      onChange({ ...schema2json(schemaData, jsonData), [key]: { color } });
      assert.deepEqual(form().jsonData[key], { color });
    }
  }
  schemaStore.editSchemaData('0', 'name', { style: { color: 'red' } });
  assert.deepEqual(form().jsonData.style, { color: 'red' });
}

const css = schemaRegistry.get('css-code');
assert.equal(css.isContainer, false);
assert.equal(css.propsSchema.properties.default.type, 'css-code');
assert.deepEqual(schema2json(css.defaultSchema), {});
const cssExample = require('../docs/examples/fields/css-code.json');
assert.deepEqual(schema2json(cssExample), {
  wrapperCustomStyle: cssExample.properties.wrapperCustomStyle.default,
});
const saved = JSON.parse(JSON.stringify(initialJsonData));
assert.deepEqual(schema2json(initialSchema, saved), saved);

assert.deepEqual(initialSchema.propertyOrder, [
  'data',
  'props',
  'style',
  'cmpEvent',
]);
const { data, props, cmpEvent } = initialJsonData;
const propFields = initialSchema.properties.props.properties;
assert.equal(propFields.schedule.title, '时间相关配置');
assert.equal(propFields.content.title, '报表元素相关配置');
const fields = initialSchema.properties.data.properties;
assert.ok(data.rows.length > 1);
for (const axis of ['xfield_x', 'field_y']) {
  const values = fields[axis].options.map((option) => option.value);
  assert.ok(values.includes(data[axis]), `${axis} 的初始值必须是可选项`);
  for (const key of values) {
    assert.ok(
      data.rows.every((row) => key in row),
      `样例数据缺少 ${key}`,
    );
  }
}
assert.ok(data.comparison.length > 1);
for (const item of data.comparison) {
  assert.deepEqual(
    item,
    fields.comparison.options.find((option) => option.value === item.value),
  );
}
assert.equal(props.schedule.hours.opensAt, '09:00');
assert.equal(props.schedule.period.rangeStart, '2026-06-01');
assert.equal(props.content.title, '');
assert.equal(cmpEvent.onEvent.click.actions.length, 2);

// 预览共用表单中的数据，分组、筛选和排序不能反过来修改表单。
const preview = (changes, props) =>
  chartModel({ data: { ...data, ...changes }, props });
const initial = chartModel(initialJsonData);
assert.equal(initial.title, '地区浏览量分布');
assert.equal(preview({}, { content: { title: '渠道报表' } }).title, '渠道报表');
assert.equal(initial.total, 26840);
assert.equal(initial.slices[0].label, '上海');
assert.equal(initial.slices[0].percent, '32.0%');
assert.equal(initial.totals.get('orders'), 1328);
assert.equal(initial.totals.get('total').toFixed(1), '84.2');

const channels = preview(
  { xfield_x: 'channel', field_y: 'uv' },
  { sort: 'asc', precision: 2 },
);
assert.equal(channels.total, 10130);
assert.deepEqual(
  channels.slices.map((slice) => slice.label),
  ['客户端', '小程序', '网站'],
);
assert.equal(channels.slices[2].value, 3210 + 1530);
assert.equal(channels.slices[2].percent, '46.79%');
assert.ok(!channels.comparison.some((metric) => metric.value === 'uv'));

const filtered = preview({
  filters: {
    region: ['east', 'hangzhou'],
    channels: [data.filters.channels[1]],
  },
});
assert.equal(filtered.slices.length, 1);
assert.equal(filtered.total, 6200);
assert.equal(filtered.totals.get('orders'), 318);
assert.equal(filtered.slices[0].ratio, 1);
assert.equal(
  preview({ filters: { region: ['north', 'beijing'], channels: ['web'] } })
    .total,
  0,
);
assert.equal(preview({ rows: [] }).slices.length, 0);
assert.equal(
  preview({ rows: [{ name: '新地区', pv: 0 }], filters: {} }).slices[0].percent,
  '0.0%',
);
assert.equal(
  preview({ rows: [{ name: '广州', pv: '42' }], filters: {} }).total,
  42,
);
assert.deepEqual(initialJsonData, saved);

// #183 筛选只作用于图表。切换指标后继续修改未命中行，再清除筛选，原有顺序和改动都应保留。
{
  const example = JSON.parse(JSON.stringify(initialJsonData));
  const order = example.data.rows.map(row => row.name);
  const east = { region: ['east'], channels: ['web'] };
  example.data.filters = east;
  assert.equal(chartModel(example).total, 8600);
  example.data.field_y = 'orders';
  assert.equal(chartModel(example).total, 426);
  const beijing = example.data.rows.find(row => row.name === '北京');
  beijing.orders += 1;
  assert.equal(chartModel(example).total, 426);
  example.data.filters = {};
  assert.equal(chartModel(example).total, 1329);
  assert.deepEqual(example.data.rows.map(row => row.name), order);
  assert.deepEqual(fields.filters.summaryFields, ['region', 'channels']);
  assert.equal(fields.rows.summaryField, 'name');
}
