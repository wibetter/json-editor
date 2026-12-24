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
    // 扫描所有异步分块，不能只检查通常只有转发代码的包根入口。
    for (const file of fs
      .readdirSync(output, { recursive: true })
      .filter((f) => /\.m?js$/.test(f))) {
      const code = fs.readFileSync(path.join(output, file), 'utf8');
      // 同时检查 require、静态和动态 import，包括 CSS 等包内子路径。
      for (const { fileName: id } of ts.preProcessFile(code, true, true)
        .importedFiles) {
        if (isBuiltin(id)) continue;
        // 从实际引用位置解析，确保 npm files 白名单没有漏掉样式、富文本或哈希子模块。
        if (id.startsWith('.')) {
          const target = path.resolve(output, path.dirname(file), id);
          assert.ok(
            fs.existsSync(target),
            name + '/' + dir + '/' + file + ' 缺少本地依赖 ' + id,
          );
          continue;
        }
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

// CommonJS 宿主通常通过样式 loader 处理 CSS。本次独立 Node 检查只跳过样式解析，
// 验证默认导出、公式依赖与历史入口，实际样式的加载和覆盖由浏览器页面断言。
const { createRequire } = require('node:module');
const consumer = createRequire(path.resolve('package.json'));
require.extensions['.css'] = () => {};
for (const name of ['@wibetter/json-editor', '@wibetter/json-schema-editor']) {
  const current = consumer(name);
  assert.equal(typeof current.default, 'function', name + ' 缺少默认组件');
  assert.equal(current.default, consumer(name + '/lib/index').default);
  assert.equal(current.default, consumer(name + '/lib/index.js').default);

  // 顺着 ESM 的静态 import 和 export 追踪首屏依赖，不遍历动态 import()。
  // 即使文件名中包含构建哈希，也能识别重型控件意外被同步引入的情况。
  const root = path.dirname(consumer.resolve(name + '/package.json'));
  // 检查包的实体文件，避免条件导出在当前 Node 环境可用，却漏掉旧工具或类型检查器需要的文件。
  const required = [
    'index.d.ts',
    'lib/index.js',
    'lib/index.css',
    'esm/basic.mjs',
    'esm/basic.d.mts',
    'dist/index.css',
  ];
  if (name === '@wibetter/json-editor') {
    required.push(
      'FORMULA-LICENSE.txt',
      'dist/rich-text/index.css',
      'dist/rich-text/NOTICE.txt',
    );
    // HTML 序列化应使用宿主的 ReactDOM，避免富文本分块内意外捆绑另一套 React 实现。
    const richText = fs.readFileSync(
      path.join(root, 'dist/rich-text/index.js'),
      'utf8',
    );
    assert.match(richText, /require\(["']react-dom\/server\.browser["']\)/);
  }
  for (const file of required) {
    assert.ok(
      fs.statSync(path.join(root, file)).size > 0,
      name + ' 文件为空 ' + file,
    );
  }
  const visited = new Set();
  function visit(file) {
    if (visited.has(file)) return;
    visited.add(file);
    const code = fs.readFileSync(file, 'utf8');
    const source = ts.createSourceFile(
      file,
      code,
      ts.ScriptTarget.Latest,
      false,
      ts.ScriptKind.JS,
    );
    for (const statement of source.statements) {
      if (
        !ts.isImportDeclaration(statement) &&
        !ts.isExportDeclaration(statement)
      )
        continue;
      const id = statement.moduleSpecifier?.text;
      if (!id) continue;
      assert.doesNotMatch(
        id,
        /^(react-ace|ace-builds|react-color|braft-editor)(\/|$)|\/rich-text\//,
        '重型依赖进入首屏 ' + id,
      );
      if (id.startsWith('.') && id.endsWith('.mjs'))
        visit(path.resolve(path.dirname(file), id));
    }
  }
  visit(path.resolve(root, consumer(name + '/package.json').module));
  const chunks = fs.readdirSync(path.join(root, 'dist/esm/chunks'));
  const controls =
    name === '@wibetter/json-editor'
      ? [
          'TextEditor',
          'ColorFormV3',
          'JsonForm',
          'CodeAreaForm',
          'HtmlAreaForm',
          'InputFormula',
          'EventAction',
          'JsonView',
        ]
      : ['JsonView'];
  for (const type of controls) {
    const chunk = chunks.find((file) => file.startsWith(type + '-'));
    assert.ok(chunk, name + ' 缺少 ' + type + ' 分块');
    assert.ok(
      !visited.has(path.join(root, 'dist/esm/chunks', chunk)),
      type + ' 被提前加载',
    );
  }
}
assert.equal(
  consumer('@wibetter/json-editor').evalExpression('amount + 2', { amount: 3 }),
  5,
);
