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
