'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { build } = require('akfun');
const demo = require('../akfun.config');

// 复用 Demo 的浏览器目标和 Babel 范围，通过 AKFun 生成可在 Node 中执行的解析器。
// 这样可以检查 CSS 错误对象跨编译后的继承行为，直接 require 原始源码无法覆盖这个场景。
const entry = require.resolve('postcss/lib/parse', {
  paths: [path.resolve(__dirname, '../packages/json-editor')],
});
const output = fs.mkdtempSync(path.join(os.tmpdir(), 'json-editor-demo-css-'));
build(
  'lib',
  {
    webpack: demo.webpack,
    build2lib: {
      NODE_ENV: 'development',
      entry: { parser: entry },
      assetsRoot: output,
      assetsSubDirectory: '',
      cssExtract: false,
      output: {
        filename: 'parser.cjs',
        library: { type: 'commonjs2', name: undefined },
      },
    },
  },
  undefined,
  () => {
    // 只清理本次测试创建的目录。断言失败必须传递给 npm test。
    try {
      const parse = require(path.join(output, 'parser.cjs'));
      assert.equal(parse('a { color: red }').first.first.value, 'red');
      assert.throws(() => parse('a {'), { name: 'CssSyntaxError' });
    } finally {
      fs.rmSync(output, { recursive: true, force: true });
    }
  },
);
