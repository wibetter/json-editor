// 使用源码中的纯函数验证数据协议，避免浏览器外观变化掩盖类型或隐私回归。
const assert = require('node:assert/strict');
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
