'use strict';

const path = require('node:path');
const fs = require('node:fs');

/**
 * AKFun 负责独立编译 Braft 和扩展。通过编译器提供的模块列表收集实际打入包内的许可证，
 * 避免把 React 等外部依赖、工作区自身和仅用于编译的依赖写进公告文件。
 */
class RichTextNotices {
  apply(compiler) {
    compiler.hooks.thisCompilation.tap('RichTextNotices', (compilation) => {
      compilation.hooks.processAssets.tap('RichTextNotices', () => {
        const packages = new Map();
        for (const mod of compilation.modules) {
          const { descriptionFileRoot: dir, descriptionFileData: pkg } =
            mod.resourceResolveData || {};
          if (pkg?.name && dir && dir !== compiler.context) {
            packages.set(pkg.name + '@' + pkg.version, { dir, pkg });
          }
        }
        // 固定顺序和行尾，保证相同依赖集合的发布产物可重复构建。
        const notices = [...packages.keys()].sort().map((name) => {
          const { dir, pkg } = packages.get(name);
          const files = fs
            .readdirSync(dir)
            .filter((f) => /^(license(\.\w+)?|patents)$/i.test(f))
            .sort();
          return [
            name + ' (' + pkg.license + ')',
            ...files.map((f) =>
              fs.readFileSync(path.join(dir, f), 'utf8').trim(),
            ),
          ].join('\n');
        });
        const text = notices.join('\n\n').replace(/[ \t]+$/gm, '') + '\n';
        compilation.emitAsset(
          'NOTICE.txt',
          new compiler.webpack.sources.RawSource(text),
        );
      });
    });
  }
}

/** 将旧版 Braft 依赖留在构建期。清除 AKFun 默认的 UMD 库名称，使默认导出就是编辑器本身。 */
module.exports = function richTextConfig(resolve) {
  return {
    entry: { index: './src/renderers/TextEditor/braft.ts' },
    assetsRoot: resolve('dist/rich-text'),
    assetsSubDirectory: '',
    output: {
      filename: 'index.js',
      library: { type: 'commonjs2', name: undefined, export: 'default' },
    },
    ignoreNodeModules: false,
    externals: {
      react: 'commonjs react',
      'react-dom': 'commonjs react-dom',
      // HTML 转换器还会引入 server 子路径。这里必须使用宿主版本，避免将 React 16 固化进分块。
      'react-dom/server': 'commonjs react-dom/server',
      'react-color': 'commonjs react-color',
    },
    plugins: [new RichTextNotices()],
  };
};
