const assert = require('node:assert/strict');
const {
  compileExpression,
  evalExpression,
  expressionScope,
  fieldExpressionScope,
  getExprProperties,
} = require('../packages/json-editor/src/formula');
{
  const scope = { enabled: true, rows: [0, 2], label: 'short' };
  const source = "enabled && rows[1] > 0 ? label : 'hidden'";
  const compiled = compileExpression(source);
  assert.equal(compiled(scope), 'short');
  assert.equal(compileExpression(source), compiled);
  assert.throws(() => compileExpression('1 +'), (first) => {
    assert.throws(() => compileExpression('1 +'), (second) => first === second);
    return true;
  });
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
    evalExpression('ROUND(MAX(price * qty, 0) / 3, 2)', { price: 10, qty: 2 }),
    6.67,
  );

  // 优先级、结合性与短路运算都使用 JS 语义，保留原始操作数的类型。
  assert.equal(evalExpression('2 ** 3 ** 2', {}), 512);
  assert.equal(evalExpression('-(2 ** 2)', {}), -4);
  assert.equal(evalExpression('(-2) ** 2', {}), 4);
  assert.equal(evalExpression('0xf + 0b11 + 1e2', {}), 118);
  assert.equal(evalExpression("'\\u4e2d' + '文' /* ; */ // ||", {}), '中文');
  assert.equal(evalExpression('1 === 2 < 3', {}), false);
  assert.equal(evalExpression("null ?? (false || (0 || 2))", {}), 2);
  assert.equal(evalExpression('undefined ?? 3', {}), 3);
  assert.equal(evalExpression('rows[enabled ? 1 : 0] && label', scope), 'short');
  assert.equal(evalExpression('SUM([1, +rows[1], -1])', scope), 2);
  assert.equal(evalExpression("model['unit-price']", { model: { 'unit-price': 3 } }), 3);
  assert.equal(evalExpression('MIN + MIN(2, 3)', { MIN: 1 }), 3);
  assert.equal(evalExpression('IF(true, 1, missing)', {}), 1);
  assert.equal(evalExpression('enabled && !(rows.length < 2) ? label : missing', scope), 'short');
  assert.equal(evalExpression("'' || (0 ?? missing)", scope), 0);
  assert.equal(evalExpression("false || ('ok' && 'value')", scope), 'value');
  assert.equal(evalExpression('null ?? rows[index]', { ...scope, index: 1 }), 2);
  assert.equal(evalExpression('data[key] + 中文', { data: { x: 3 }, key: 'x', 中文: 2 }), 5);
  assert.equal(evalExpression("'=== && ! ||' === text", { text: '=== && ! ||' }), true);
  assert.equal(evalExpression('flag == 1 && flag !== 1', { flag: '1' }), true);

  // 保存阶段拒绝超出允许范围的节点，包括没有命中的分支和合法表达式之后的附加语句。
  for (const source of [
    '2 ^ 3', '-2 ** 2', '3!', 'a and b', 'a or b', 'not a', 'a in rows',
    'x; y', 'x;', 'x\ny', 'x, y', '/* 空 */', 'let x = 1', 'a = 2', '++a',
    'typeof a', 'new Date()', 'this', '() => 1', '({x: 1})', 'a?.x', '/x/', '10n',
    '[1,,2]', '[...rows]', 'SUM(...rows)', 'model.method()', 'Math.max(1, 2)',
    'true ? 1 : (x = 2)', 'false && model.__proto__', 'model["constructor"]',
    'prototype', 'a ?? b || c',
  ]) assert.throws(() => compileExpression(source), undefined, source);
  const badCall = '价格 > 0 ? unknown(价格) : 0';
  assert.throws(() => compileExpression(badCall), (e) => e.offset === badCall.indexOf('unknown'));
  assert.equal(evalExpression('Math.PI', {}), '');
  assert.equal(evalExpression('missing ?? 1', {}), '');
  assert.equal(
    evalExpression('model.inherited', {
      model: Object.create({ inherited: 1 }),
    }),
    '',
  );
  assert.equal(evalExpression('row[2]', { row: [1] }), '');
  assert.equal(evalExpression('callback()', { callback: () => 42 }), '');
  assert.equal(evalExpression('callback', { callback: () => 42 }), '');
  assert.equal(evalExpression('model[key]', { model: { constructor: 1 }, key: 'constructor' }), '');
  assert.throws(() => compileExpression('random()'), /未知公式函数/);
  assert.throws(() => compileExpression('IF(true, 1, unknown())'), /未知公式函数/);
  let conversions = 0;
  const modelValue = { valueOf() { conversions++; return 7; } };
  assert.equal(evalExpression('value * 2', { value: modelValue }), '');
  assert.equal(evalExpression('ABS(value)', { value: modelValue }), '');
  assert.equal(conversions, 0);
  assert.equal(evalExpression('f(x) = x + 1', {}), '');
  assert.equal(evalExpression('x; y', { x: 1, y: 2 }), '');
  assert.equal(evalExpression('1'.repeat(4097), {}), '');
  assert.equal(evalExpression('('.repeat(65) + '1' + ')'.repeat(65), {}), '');
  assert.equal(evalExpression('('.repeat(64) + '1' + ')'.repeat(64), {}), 1);
  assert.equal(evalExpression('1+'.repeat(65) + '1', {}), '');
  assert.equal(evalExpression('1+'.repeat(64) + '1', {}), 65);
  assert.equal(evalExpression('[' + 'x,'.repeat(999) + 'x]', { x: 1 }).length, 1000);
  assert.equal(evalExpression('', {}), false);

  // 左侧函数与联动公式使用同一个解释器。分支短路使未选中的缺失变量不影响结果。
  const read = compileExpression('SUM(1, user.id)');
  assert.equal(read({ user: { id: 7 } }), 8);
  assert.throws(() => read({}), /未知字段/);
  assert.throws(() => compileExpression('SUM(1,')); // 保存时只校验语法
  assert.equal(evalExpression('IF(AND(true, OR(true, missing)), SUM(rows), missing)', scope), 2);
  assert.equal(evalExpression('COUNT(rows) + MAX(rows) - MIN(rows)', scope), 4);
  assert.equal(evalExpression('UPPER(TRIM(" ab "))', {}), 'AB');
  assert.equal(evalExpression("IFS(false, missing, MONTH('2026-06-01'))", {}), 6);
  // 日期函数严格校验 ISO 输入。带时区时取宿主本地日期。
  const parts = compileExpression('CONCATENATE(YEAR(d), "-", MONTH(d), "-", DAY(d))');
  for (const [d, expected] of [
    ['2024-02-29', '2024-2-29'], ['20240229', '2024-2-29'],
    ['2024-060', '2024-2-29'], ['2020-W53-7', '2021-1-3'],
    ['2024-12-31T24:00', '2025-1-1'], ['2026-07-03 13:25', '2026-7-3'],
    ['0001-01-01', '1-1-1'],
  ]) assert.equal(parts({ d }), expected);
  for (const d of ['2025-01-01T00:15:00+09:00', '2024-12-31T23:50:00.400Z']) {
    const local = new Date(d);
    assert.equal(parts({ d }), [local.getFullYear(), local.getMonth() + 1, local.getDate()].join('-'));
  }
  for (const d of ['2023-02-29', '2024-04-31', '2024-12-31T24:01', '2024-01-01T13:60', '2021-W53-1', '2023-366', '2026/01/01', null, 42]) {
    assert.throws(() => parts({ d }), /日期文本/);
    assert.equal(evalExpression('DAY(d)', { d }), '');
  }
  assert.equal(evalExpression('XOR(true, false, true)', {}), false);
  assert.equal(evalExpression('SUM + SUM(1, 2)', { SUM: 4 }), 7);
  assert.equal(evalExpression('SUM(model)', { model: {} }), '');
  // 即使宿主数组定义了同名方法，聚合也只使用元素值。
  const values = Object.assign([2, 3], { reduce: () => 99 });
  assert.equal(evalExpression('SUM(values)', { values }), 5);

  const props = {
    totalExpr: 'MAX(price * qty, 0)',
    readOnlyOn: 'qty <= 0 || locked',
  };
  assert.deepEqual(
    getExprProperties({ ...props }, { price: 10, qty: 3, locked: false }),
    { ...props, total: 30, readOnly: false },
  );
  // 公式结果仅写入普通配置项，不允许通过后缀生成原型相关属性。
  const schema = getExprProperties({ __proto__Expr: 'model' }, { model: {} });
  assert.equal(Object.getPrototypeOf(schema), Object.prototype);
  const context = expressionScope({ price: 4, qty: 3 }, { price: 7 });
  assert.equal(evalExpression('price * qty', context), 21);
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
    evalExpression('enabled || other', model);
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
}

// 实例函数与模板过滤器的显式授权不会污染默认编译缓存。函数只在读取相应分支时调用。
{
  const {
    compileTemplate,
    trialContext,
    validateTemplateExpressions,
  } = require('../packages/json-editor/src/formula');
  let calls = 0;
  const options = {
    functions: {
      AVG: {
        evaluate: (...values) => {
          calls++;
          return values.reduce((sum, v) => sum + v, 0) / values.length;
        },
      },
      ARRAYMAP: { allowArrow: true, evaluate: (rows, fn) => rows.map(fn) },
    },
    filters: { raw: (v) => v },
    trialContext: ({ eventName }) => ({
      event: { data: { name: eventName } },
      qty: 3,
      price: 2.01,
      rows: [1, 2],
      a: '<test>',
    }),
  };
  const snapshot = trialContext(
    { text: '{"event":{"type":"click","data":{}}}', sources: {} },
    options,
    { eventName: 'click' },
  );
  const data = JSON.parse(snapshot.text);
  assert.deepEqual(data.event, { type: 'click', data: { name: 'click' } });
  assert.equal(snapshot.sources.price, '实例试算数据');
  for (const [source, expected] of [
    ['ROUND(qty * price, 2)', 6.03],
    ['AVG(1,2,3)', 2],
    ['ARRAYMAP(rows, x => x * 2)', [2, 4]],
    ['a | raw', '<test>'],
  ]) {
    const template = '${' + source + '}';
    validateTemplateExpressions(template, options);
    assert.deepEqual(compileTemplate(template, options)(data), expected);
    assert.deepEqual(
      compileExpression(source, options, 'template')(data),
      expected,
    );
    if (!source.startsWith('ROUND'))
      assert.throws(() => compileTemplate(template));
  }
  assert.equal(
    compileTemplate('金额 ${ROUND(qty * price,2)} · ${a | raw}', options)(data),
    '金额 6.03 · <test>',
  );
  assert.throws(() => compileExpression('a | raw', options), /运算符/);
  assert.throws(() => compileTemplate('${a | missing}', options), /过滤器/);
  assert.throws(() => compileExpression('AVG(x => x)', options), /不支持/);
  assert.throws(
    () => compileExpression('ARRAYMAP(rows, x => x.constructor)', options),
    /不能访问/,
  );
  assert.throws(() =>
    compileExpression('ARRAYMAP(rows, x => {return x})', options),
  );
  assert.throws(
    () => compileExpression('IF(true, 1, unknown())', options),
    /未知/,
  );
  calls = 0;
  assert.equal(compileExpression('false && AVG(1,2)', options)(data), false);
  assert.equal(compileExpression('IF(true,1,AVG(1))', options)(data), 1);
  assert.equal(calls, 0);
  const source = 'AVG(1,2,3)';
  const another = { functions: { AVG: { evaluate: () => 42 } } };
  assert.equal(compileExpression(source, another)(data), 42);
  another.functions.AVG.evaluate = () => 24;
  assert.equal(compileExpression(source, another)(data), 24);
  assert.equal(compileExpression(source, options)(data), 2);
  assert.throws(() => compileExpression(source), /未知/);
  const template = '提示 ${qty} ·\n 金额 ${NOPE(price)}';
  assert.throws(
    () => compileTemplate(template, options),
    (error) => error.offset === template.indexOf('NOPE'),
  );
  assert.throws(
    () => compileExpression('NOPE(price)'),
    (error) => error.offset === 0,
  );
}
