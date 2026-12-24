'use strict';

const path = require('node:path');

/**
 * 两个编辑器共用 AKFun 的 Rollup 配置。入口只负责导出 API 和引入基础样式，
 * 控件分块边界由源码里的动态 import 决定，构建时不替换任何渲染器。
 */
module.exports = function editorConfig(resolve, withRichText = false) {
  const dir = resolve('dist');

  /** 两种格式共用输出根目录，使 TypeScript 的声明目录位于每个输出目标内。 */
  function output(format, folder, ext) {
    const esm = format === 'es';
    return {
      dir,
      format,
      exports: 'named',
      // CommonJS 宿主可能拿到带 __esModule 的命名空间。按标记读取默认导出，
      // 让 rc-switch 等控件传给 React 的是组件本身，同时保留普通 CommonJS 函数。
      interop: 'auto',
      entryFileNames: folder + '/index.' + ext,
      chunkFileNames: folder + '/chunks/[name]-[hash].' + ext,

      /** Braft 独立构建，Rollup 根据引用模块的位置换算相对路径。严格 ESM 解析需补齐子路径后缀。 */
      paths(id) {
        if (withRichText && id === resolve('src/renderers/TextEditor/braft')) {
          return 'rich-text/index.js';
        }
        return /^(lodash|ace-builds)\//.test(id) && !path.extname(id)
          ? id + '.js'
          : id;
      },

      /** 仅入口引入公共样式。富文本 CSS 随实际用到 Braft 的分块加载。 */
      banner(chunk) {
        const css = chunk.isEntry
          ? '../index.css'
          : withRichText &&
              chunk.moduleIds.includes(
                resolve('src/renderers/TextEditor/index.tsx'),
              )
            ? '../../rich-text/index.css'
            : null;
        if (!css) return '';
        return esm ? "import '" + css + "';" : "require('" + css + "');";
      },
    };
  }

  return {
    type: 'ts',
    input: resolve('src/main.tsx'),
    declaration: true,
    declarationDir: resolve('dist/types'),
    svgDir: 'src/assets/**/*.svg',
    compress: false,
    // SchemaEditor 始终复用宿主的 JSONEditor，确保设计器内的高级面板也能读取注册表。
    external: [
      'react',
      'react-dom',
      ...(withRichText ? ['./braft'] : ['@wibetter/json-editor']),
    ],
    output: [output('es', 'esm', 'mjs'), output('cjs', 'lib', 'js')],
  };
};
