const assert = require('node:assert/strict');
const source = require('../packages/json-utils/src/main');
const published = require('@wibetter/json-utils');

// 同时固定 new Date() 和 Date.now()，让两次写入稳定落在同一毫秒。
const RealDate = Date;
const now = Date.UTC(2026, 0, 1);
global.Date = class extends RealDate {
  constructor(...args) {
    super(...(args.length ? args : [now]));
  }
  static now() {
    return now;
  }
};

try {
  for (const { isEqual, isEqualByIdT } of [source, published]) {
    const first = { x: 1, lastUpdateTime: Date.now() };
    const second = { x: 2, lastUpdateTime: Date.now() };
    assert.equal(isEqual(first, second), false);
    assert.equal(isEqual({ id: 1, x: 1 }, { id: 1, x: 2 }), false);

    const future = Date.now() + 60_000;
    assert.equal(
      isEqual(
        { lastUpdateTime: future, x: 1 },
        { lastUpdateTime: future, x: 2 },
      ),
      false,
    );

    const version = { id: 1, lastUpdateTime: Date.now() };
    const before = { ...version, rows: [{ title: 'A' }] };
    const after = { ...version, rows: [{ title: 'B' }] };
    assert.equal(isEqual(before, after), false);
    assert.equal(isEqual(before, { rows: [{ title: 'A' }], ...version }), true);
    assert.equal(isEqual(before, { ...before, lastUpdateTime: future }), false);
    assert.equal(isEqual(before, { ...before, id: 2 }), false);

    // 只有显式选择按标识和版本比较时，才可跳过其他字段。
    assert.equal(isEqualByIdT(first, second), true);
    assert.equal(isEqualByIdT({ id: 0, x: 1 }, { id: 0, x: 2 }), true);
    assert.equal(isEqualByIdT(before, after), true);
    assert.equal(
      isEqualByIdT(before, { ...before, lastUpdateTime: future }),
      false,
    );
    assert.equal(isEqualByIdT({ x: 1 }, { x: 2 }), false);
  }
} finally {
  global.Date = RealDate;
}
