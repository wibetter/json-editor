'use strict';
const path = require('path');
// 统一路径解析
function resolve(dir) {
  return path.resolve(__dirname, dir);
}

// 包括生产和开发的环境配置信息
module.exports = {
  settings: {
    enableESLint: false, // 调试模式是否开启ESLint，默认开启ESLint检测代码格式
    enableESLintFix: false, // 是否自动修正代码格式，默认不自动修正
    enableStyleLint: false, // 是否开启StyleLint，默认开启ESLint检测代码格式
    enableStyleLintFix: false, // 是否需要StyleLint自动修正代码格式
  },
  webpack: {
    resolve: {
      // webpack的resolve配置
      extensions: ['.js', '.jsx', '.ts', '.tsx', '.umd.js', '.vue', '.json'], // 用于配置webpack在尝试过程中用到的后缀列表
      alias: {
        '@': resolve('src'),
        $core: resolve('src/core'),
        $components: resolve('src/components'),
        $schemaRenderer: resolve('src/schemaRenderer'),
        $utils: resolve('src/utils'),
        $assets: resolve('src/assets'),
        $public: resolve('../../public'),
        $store: resolve('src/store'),
        $types: resolve('src/types'),
        $schema: resolve('src/schema'),
        $customSchema: resolve('src/customSchema'),
      },
    },
    // createDeclaration: true, // 打包时是否创建ts声明文件
    ignoreNodeModules: false, // 打包时是否忽略 node_modules
    allowList: [], // ignoreNodeModules为true时生效
    externals: [],
    projectDir: ['src', '../../shared'],
    template: require.resolve('../../public/template.html'), // 默认html模板
    // sassResources中的sass文件会自动注入每一个sass文件中
    sassResources: [
      resolve('./src/assets/css/common.scss'),
      resolve('./src/assets/css/mixin.scss'),
    ],
    plugins: [], // 用于配置自定义plugins
  },
  dev: {
    entry: {
      index: require.resolve('./src/demo.tsx'),
    },
    NODE_ENV: 'development',
    port: 80,
    autoOpenBrowser: true,
    assetsPublicPath: '/', // 设置静态资源的引用路径（根域名+路径）
    assetsSubDirectory: '',
    hostname: 'localhost',
    cssSourceMap: false,
  },
  // 包名入口按模块格式选择 ESM 或 CommonJS，各自生成按需加载的分块。
  build2esm: require('../../build/editor.config')(resolve),
};
