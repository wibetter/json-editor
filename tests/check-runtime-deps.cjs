const assert = require('node:assert/strict');
const fs = require('node:fs');
const { isBuiltin } = require('node:module');
const path = require('node:path');
const ts = require('typescript');

// 直接读取消费项目中安装的发布包，避免依赖提升掩盖清单漏项。
for (const workspace of require('../package.json').workspaces) {
  const { name } = require(`../${workspace}/package.json`);
  const root = path.resolve('node_modules', name);
  const pkg = require(path.join(root, 'package.json'));
  const declared = new Set([
    ...Object.keys(pkg.dependencies || {}),
    ...Object.keys(pkg.peerDependencies || {}),
  ]);
  for (const dir of ['lib', 'esm', 'dist']) {
    const output = path.join(root, dir);
    if (!fs.existsSync(output)) continue;
    for (const file of fs
      .readdirSync(output)
      .filter((f) => /\.m?js$/.test(f))) {
      const code = fs.readFileSync(path.join(output, file), 'utf8');
      // 同时检查 require、静态和动态 import，包括 CSS 等包内子路径。
      for (const { fileName: id } of ts.preProcessFile(code, true, true)
        .importedFiles) {
        if (id.startsWith('.') || isBuiltin(id)) continue;
        const dep = id
          .split('/')
          .slice(0, id.startsWith('@') ? 2 : 1)
          .join('/');
        assert.ok(
          declared.has(dep),
          `${name}/${dir}/${file} 引用了 ${id}，缺少运行时依赖 ${dep}`,
        );
      }
    }
  }
}
