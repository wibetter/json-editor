'use strict';
const path = require('node:path');

/**
 * 在线和离线示例使用同一个入口、同一份字段定义，保证交互与文档展示的源码一致。
 * 线上保留动态分块，离线页面合并 JS 资源，避免 file:// 模式下浏览器限制跨文件模块加载。
 */
module.exports = function docsDemoConfig(output, schemas, offline) {
  const docs = path.resolve(__dirname, '../docs');
  return {
    webpack: {
      template: path.join(docs, '.vitepress/example-entry.html.template'),
      projectDir: ['docs/examples', 'docs/.vitepress'],
    },
    build: {
      entry: { index: path.join(docs, '.vitepress/demo.jsx') },
      assetsRoot: output,
      assetsPublicPath: './',
      ignorePublicAssets: true,
      plugins: [
        {
          /** 在 AKFun 的编译实例上注入字段定义，离线预览无需 fetch 本地 JSON。 */
          apply(compiler) {
            const { DefinePlugin, optimize } = compiler.webpack;
            new DefinePlugin({
              __MANUAL_FIELDS__: JSON.stringify(schemas),
            }).apply(compiler);
            if (offline)
              new optimize.LimitChunkCountPlugin({ maxChunks: 1 }).apply(
                compiler,
              );
          },
        },
      ],
    },
  };
};
