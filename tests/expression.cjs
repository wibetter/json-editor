const assert = require('node:assert/strict');
const {
  expressionScope,
} = require('../packages/json-editor/src/core/expressionScope');
const { Parser } = require('expr-eval');
const parse = Parser.prototype.parse;
let parses = 0;
Parser.prototype.parse = function (source) {
  parses++;
  return parse.call(this, source);
};
try {
  const {
    evalExpression,
  } = require('../packages/json-editor/src/utils/expression');
  const scope = { enabled: true, rows: [0, 2], label: 'short' };
  for (let i = 0; i < 10; i++)
    assert.equal(
      evalExpression("enabled && rows[1] > 0 ? label : 'hidden'", scope),
      'short',
    );
  assert.equal(parses, 1);
  assert.equal(evalExpression('false && absent', scope), false);
  assert.equal(evalExpression('absent', scope), '');
  assert.equal(evalExpression('label = "changed"', scope), '');
  assert.equal(scope.label, 'short');
  assert.equal(evalExpression('label()', scope), '');
  assert.equal(evalExpression('1 +', scope), '');
  assert.equal(
    evalExpression("enabled && rows[1] > 0 ? label : 'hidden'", {
      ...scope,
      label: 'new',
    }),
    'new',
  );
  assert.equal(
    evalExpression('roundTo(max(price * qty, 0) / 3, 2)', {
      price: 10,
      qty: 2,
    }),
    6.67,
  );
  assert.equal(evalExpression('sqrt(16) + 2 ^ 3', {}), 12);
  assert.equal(
    evalExpression("status in ['open', 'done']", { status: 'open' }),
    true,
  );
  assert.equal(evalExpression('length(rows)', scope), 2);
  assert.equal(
    evalExpression(
      'enabled and not (rows.length < 2) ? label : missing',
      scope,
    ),
    'short',
  );
  assert.equal(evalExpression("'' || (0 ?? missing)", scope), 0);
  assert.equal(evalExpression("false or ('ok' && 'value')", scope), true);
  assert.equal(
    evalExpression('null ?? rows[index]', { ...scope, index: 1 }),
    2,
  );
  assert.equal(
    evalExpression('data[key] + 中文', { data: { x: 3 }, key: 'x', 中文: 2 }),
    5,
  );
  assert.equal(
    evalExpression("'=== && ! ||' === text", { text: '=== && ! ||' }),
    true,
  );
  assert.equal(evalExpression('flag == 1 and flag !== 1', { flag: '1' }), true);
  assert.equal(
    evalExpression('model.inherited', {
      model: Object.create({ inherited: 1 }),
    }),
    '',
  );
  assert.equal(evalExpression('row[2]', { row: [1] }), '');
  assert.equal(evalExpression('callback()', { callback: () => 42 }), '');
  assert.equal(evalExpression('f(x) = x + 1', {}), '');
  assert.equal(evalExpression('x; y', { x: 1, y: 2 }), '');
  assert.equal(evalExpression('1'.repeat(4097), {}), '');
  assert.equal(evalExpression('('.repeat(65) + '1' + ')'.repeat(65), {}), '');
  assert.equal(evalExpression('', {}), false);

  // 左侧函数与联动公式使用同一个解释器。分支短路使未选中的缺失变量不影响结果。
  const { compileExpression } = require('../packages/json-editor/src/utils/expression');
  const read = compileExpression('SUM(1, user.id)');
  assert.equal(read({ user: { id: 7 } }), 8);
  assert.throws(() => read({}), /未知字段/);
  assert.throws(() => compileExpression('SUM(1,')); // 保存时只校验语法
  assert.equal(evalExpression('IF(AND(true, OR(true, missing)), SUM(rows), missing)', scope), 2);
  assert.equal(evalExpression('COUNT(rows) + MAX(rows) - MIN(rows)', scope), 4);
  assert.equal(evalExpression('UPPER(TRIM(" ab "))', {}), 'AB');
  assert.equal(evalExpression("IFS(false, missing, MONTH('2026-06-01'))", {}), 6);
  assert.equal(evalExpression('XOR(true, false, true)', {}), false);
  assert.equal(evalExpression('SUM + SUM(1, 2)', { SUM: 4 }), 7);
  assert.equal(evalExpression('SUM(model)', { model: {} }), '');

  const { getExprProperties } = require('../packages/json-editor/src/utils');
  const props = {
    totalExpr: 'max(price * qty, 0)',
    readOnlyOn: 'qty <= 0 or locked',
  };
  assert.deepEqual(
    getExprProperties({ ...props }, { price: 10, qty: 3, locked: false }),
    { ...props, total: 30, readOnly: false },
  );
  const context = expressionScope({ price: 4, qty: 3 }, { price: 7 });
  assert.equal(evalExpression('price * qty', context), 21);
  const { fieldExpressionScope } = require('../packages/json-editor/src/core/expressionScope');
  const root = { price: 4, qty: 3, rows: [{ price: 7 }] };
  const fieldContext = fieldExpressionScope({
    readField: (route) => route === 'rows-0' ? root.rows[0] : root,
  }, 'rows-0-formula');
  assert.equal(evalExpression('SUM(price, qty)', fieldContext), 10);
  const { observable, autorun, runInAction } = require('mobx');
  const model = observable({ enabled: true, other: 0 });
  let evaluations = 0;
  const dispose = autorun(() => {
    evaluations++;
    evalExpression('enabled === true', model);
  });
  runInAction(() => {
    model.other = 1;
  });
  assert.equal(evaluations, 1);
  runInAction(() => {
    model.enabled = false;
  });
  assert.equal(evaluations, 2);
  dispose();
} finally {
  Parser.prototype.parse = parse;
}
