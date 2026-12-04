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

const parser = require('acorn');
const parse = parser.parse;
let parses = 0;
parser.parse = (...args) => {parses++; return parse(...args);};
try {
  const {evalExpression} = require('../packages/json-utils/src/utils/expression');
  const scope = {enabled:true, rows:[0,2], label:'short'};
  for (let i=0;i<10;i++) assert.equal(evalExpression("enabled && rows[1] > 0 ? label : 'hidden'", scope),'short');
  assert.equal(parses,1);
  assert.equal(evalExpression('false && absent',scope), false);
  assert.equal(evalExpression('absent',scope),'');
  assert.equal(evalExpression('label = "changed"',scope),'');
  assert.equal(scope.label,'short');
  assert.equal(evalExpression('label()',scope),'');
  assert.equal(evalExpression('1 +',scope),'');
  const {observable,autorun,runInAction} = require('mobx');
  const model = observable({enabled:true,other:0});
  let evaluations = 0;
  const dispose = autorun(() => { evaluations++; evalExpression('enabled === true',model); });
  runInAction(() => {model.other=1;});
  assert.equal(evaluations,1);
  runInAction(() => {model.enabled=false;});
  assert.equal(evaluations,2);
  dispose();
} finally { parser.parse = parse; }
