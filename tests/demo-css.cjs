const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { getCurWebpackConfig } = require('akfun');
const webpack = require('webpack');

// 复用 demo 的浏览器目标、模块解析和 loader，仅打包自定义 CSS 用到的解析器。
// 直接在 Node 中加载 PostCSS 会跳过 Babel，无法复现编译成功、页面启动时才抛错的问题。
const { mode, target, resolve, module: loaders } = getCurWebpackConfig('dev');
const entry = require.resolve('postcss/lib/parse', {
  paths: [path.resolve(__dirname, '../packages/json-editor')],
});
const output = fs.mkdtempSync(path.join(os.tmpdir(), 'json-editor-demo-css-'));
webpack(
  {
    mode,
    target,
    resolve,
    module: loaders,
    entry,
    devtool: false,
    output: {
      path: output,
      filename: 'parser.cjs',
      library: { type: 'commonjs2' },
    },
  },
  (error, stats) => {
    try {
      assert.ifError(error);
      assert.ok(
        !stats.hasErrors(),
        stats.toString({ all: false, errors: true }),
      );
      // 执行浏览器构建产物，分别检查正常解析和继承 Error 的 CssSyntaxError。
      const parse = require(path.join(output, 'parser.cjs'));
      assert.equal(parse('a { color: red }').first.first.value, 'red');
      assert.throws(() => parse('a {'), { name: 'CssSyntaxError' });
    } finally {
      fs.rmSync(output, { recursive: true, force: true });
    }
  },
);
