'use strict';
const path = require('node:path');
// 编译工具从仓库加载，所有入口使用临时目录绝对路径，依赖解析从独立安装的消费工程开始。
const consumer = process.cwd();
process.chdir(path.join(__dirname, '..'));
const { build } = require('akfun');

// 在仅安装发布包和 React 的临时工程内解析运行时依赖。构建 loader 单独从工具工作区解析，
// 不把开发依赖目录加入 resolve.modules，防止掩盖发布包漏报的依赖。
const entries = {
  cjs: 'cjs',
  renderers: 'renderers',
  compatibility: 'compatibility',
  color: 'color',
  theme: 'theme',
  main: 'browser',
  retry: 'retry',
  lazy: 'lazy',
  formula: 'formula',
  visibility: 'visibility',
  styles: 'style',
  inputTable: 'input-table',
  events: 'event-action',
};
const react = require(
  path.join(consumer, 'node_modules/react/package.json'),
).version;
const consumerEnvironment = {
  /** 使用 AKFun 创建的编译器注入 React 版本开关。旧版 React 不应尝试解析 react-dom/client。 */
  apply(compiler) {
    compiler.options.resolveLoader.modules = [
      path.resolve(__dirname, '../node_modules'),
    ];
    new compiler.webpack.DefinePlugin({
      USE_CREATE_ROOT: JSON.stringify(react.startsWith('18.')),
    }).apply(compiler);
  },
};

// 让 AKFun 为每个用例生成真实页面并注入公共资源，保留动态请求和实际 CSS 加载行为。
build('build', {
  webpack: {
    template: path.join(__dirname, 'consumer.html'),
    projectDir: ['src'],
  },
  build: {
    entry: Object.fromEntries(
      Object.entries(entries).map(([key, value]) => [
        key,
        path.join(consumer, 'consumer-' + value + '.js'),
      ]),
    ),
    NODE_ENV: 'development',
    assetsRoot: path.join(consumer, 'dist'),
    assetsSubDirectory: '',
    assetsPublicPath: './',
    ignorePublicAssets: true,
    cssExtract: false,
    plugins: [consumerEnvironment],
  },
});
