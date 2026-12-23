const assert = require('node:assert/strict');
const { schemaError, schema2json } = require('@wibetter/json-utils');
const { initialSchema, initialJsonData } = require('../demo/chartConfig');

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
const saved = JSON.parse(JSON.stringify(initialJsonData));
assert.deepEqual(schema2json(initialSchema, saved), saved);

const { data, schedule, cmpEvent } = initialJsonData;
const fields = initialSchema.properties.data.properties;
assert.ok(data.rows.length > 1);
for (const axis of ['xfield_x', 'field_y']) {
  const values = fields[axis].options.map((option) => option.value);
  assert.ok(values.includes(data[axis]), `${axis} 的初始值必须是可选项`);
  for (const key of values) {
    assert.ok(data.rows.every((row) => key in row), `样例数据缺少 ${key}`);
  }
}
assert.ok(data.comparison.length > 1);
for (const item of data.comparison) {
  assert.deepEqual(
    item,
    fields.comparison.options.find((option) => option.value === item.value),
  );
}
assert.equal(schedule.hours.opensAt, '09:00');
assert.equal(cmpEvent.onEvent.click.actions.length, 2);
