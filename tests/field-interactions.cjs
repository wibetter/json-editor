// 使用源码中的纯函数验证数据协议，避免浏览器外观变化掩盖类型或隐私回归。
const assert = require('node:assert/strict');

// 样式声明按区域生效。选择器分组、嵌套和条件分支都需要保留原来的字段作用域。
{
  const { buildStyle } = require('../packages/json-editor/src/utils');
  const { applyStyleRules, childSelectors } = require('../packages/json-editor/src/utils/fieldStyles');
  const { parseCustomCss } = require('../packages/json-editor/src/utils/customCss');
  assert.deepEqual(buildStyle({ 'font-size': '14px', '--tone': '#fff', marginTop: 2 }), {
    fontSize: '14px', '--tone': '#fff', marginTop: 2,
  });
  const base = '[data-je-field="2"] > .content-item';
  assert.deepEqual(childSelectors(base, 'root, &:hover, :is(input, textarea), > .extra'), [
    base, base + ':hover', base + ' :is(input, textarea)', base + ' > .extra',
  ]);
  assert.deepEqual(childSelectors(base, '& + .other, ~ div, .x {} body'), []);
  const source = parseCustomCss(`
    root { --tone: #2451aa; }
    input, textarea { &:focus { border-color: var(--tone) !important; } }
    @media (min-width: 600px) { padding: 8px; }
    @font-face { font-family: global; }
  `);
  assert.deepEqual(buildStyle(source), {});
  const output = [];
  function sheet(parent = '') {
    return {
      cssRules: [],
      insertRule(text, index) {
        const rule = parent + text.slice(0, -2);
        const style = { setProperty: (...args) => output.push([rule, ...args]) };
        this.cssRules.push({ ...sheet(rule + ' '), style });
        return index;
      },
    };
  }
  applyStyleRules(sheet(), base, source);
  assert.deepEqual(output, [
    [base, '--tone', '#2451aa', ''],
    [base + ' input:focus', 'border-color', 'var(--tone)', 'important'],
    [base + ' textarea:focus', 'border-color', 'var(--tone)', 'important'],
    ['@media (min-width: 600px) ' + base, 'padding', '8px', ''],
  ]);
}
const {
  assemble,
  preview,
  conflicts,
} = require('../packages/json-editor/src/renderers/Api/request');

// 请求预览不得泄漏嵌套值。只改缓存时不能重建参数或丢掉业务属性。
{
  const original = {
    url: 'https://user:hidden@example.org/api?q=hidden',
    headers: { Authorization: 'hidden' },
    data: { list: [{ token: 'hidden' }], limit: 2, flag: false, code: '2' },
    custom: 1,
  };
  const next = assemble(
    original,
    { cache: true, cacheTime: 0 },
    new Set(['cacheTime']),
  );
  assert.deepEqual(next, { ...original, cache: 0 });
  assert.doesNotMatch(preview(next), /hidden/);
  const rows = [{ key: 'Accept' }, { key: 'accept' }, { key: ' Accept ' }];
  assert.deepEqual([...conflicts(rows, true)], [0, 1, 2]);
  assert.deepEqual([...conflicts(rows)], [0, 2]);
}

// 多行中文公式的解析错误应定位到原文中的星号。快照中行内同名值优先。
{
  const {
    compileExpression,
    trialSnapshot,
  } = require('../packages/json-editor/src/formula');
  const source = '单价字段 +\n  * 7';
  assert.throws(
    () => compileExpression(source),
    (error) => error.offset === source.indexOf('*'),
  );
  const snapshot = trialSnapshot(
    { readField: (path) => (path ? { price: 8, count: 7 } : { price: 100 }) },
    'rows-0-total',
  );
  assert.equal(snapshot.sources.price, '当前行');
  assert.equal(
    compileExpression('price * count')(JSON.parse(snapshot.text)),
    56,
  );
}

// 格式化只重排空白。重复键、长整数、指数和转义不经 JSON.stringify；折叠忽略字符串中的括号。
{
  const {
    indentJson,
    parseDraft,
    foldRanges,
  } = require('../packages/json-editor/src/components/JsonView/jsonTools');
  const raw = String.raw`{"a":9007199254740993123,"a":[1.00e+4,{"x":"\u0041}"}],"b":{}}`;
  const pretty = indentJson(raw);
  assert.equal(pretty.replace(/\s/g, ''), raw);
  assert.deepEqual(JSON.parse(pretty), JSON.parse(raw));
  assert.equal(foldRanges(pretty, 1).length, 1);
  assert.equal(foldRanges(pretty, 2).length, 1);
  assert.equal(parseDraft('  {}', 'array').offset, 2);
  assert.ok(parseDraft('{"a":1 "b":2}').error);
  for (const text of ['0', 'false', '""', 'null'])
    assert.deepEqual(parseDraft(text).value, JSON.parse(text));
}
