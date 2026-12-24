'use strict';
/**
 * 独立打包富文本编辑器，处理 React 依赖兼容问题。
 * 使用阶段：构建
 */
const fs = require('node:fs');
const path = require('node:path');
const webpack = require('webpack');

// Braft 和旧版 Draft.js 的 peer 限制在 React 16。仅在构建时使用它们，
// 将富文本实现单独输出，两个入口都从宿主加载 React、ReactDOM 和取色器。
const output = path.resolve('lib');
const styles = [
  'braft-extensions/dist/color-picker.css',
  'braft-extensions/dist/table.css',
  'braft-editor/dist/index.css',
];
const external = Object.fromEntries(
  styles.map((id) => [id, './rich-text.css']),
);
webpack(
  {
    mode: 'production',
    entry: './src/renderers/TextEditor/braft.ts',
    output: {
      path: output,
      filename: 'rich-text.js',
      library: { type: 'commonjs2', export: 'default' },
    },
    externalsType: 'commonjs',
    externals: [external, /^react(-dom)?(\/|$)/, 'react-color'],
    devtool: false,
  },
  (error, stats) => {
    if (error || stats.hasErrors()) {
      console.error(error || stats.toString({ all: false, errors: true }));
      process.exitCode = 1;
      return;
    }
    const css = styles.map((id) =>
      fs.readFileSync(require.resolve(id, { paths: [process.cwd()] }), 'utf8'),
    );
    fs.writeFileSync(path.join(output, 'rich-text.css'), css.join('\n'));
    const packages = new Map();
    for (const mod of stats.compilation.modules) {
      const { descriptionFileRoot: dir, descriptionFileData: pkg } =
        mod.resourceResolveData || {};
      if (dir && pkg?.name && dir !== process.cwd())
        packages.set(pkg.name, { dir, pkg });
    }
    const notices = [...packages.keys()].sort().map((name) => {
      const { dir, pkg } = packages.get(name);
      const files = fs
        .readdirSync(dir)
        .filter((file) => /^(license(\.\w+)?|patents)$/i.test(file))
        .sort();
      return [
        name + '@' + pkg.version + ' (' + pkg.license + ')',
        ...files.map((file) =>
          fs.readFileSync(path.join(dir, file), 'utf8').trim(),
        ),
      ].join('\n');
    });
    fs.writeFileSync(
      path.join(output, 'rich-text.NOTICE.txt'),
      notices.join('\n\n').replace(/[ \t]+$/gm, '') + '\n',
    );
  },
);
