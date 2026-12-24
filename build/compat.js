'use strict';
const fs = require('node:fs');

/**
 * 不识别 package.json exports 的工具仍会按物理路径读取旧文件。
 * 仅写入转发入口，旧调用与新入口共享实际模块、类型和样式。
 */
for (const dir of ['lib', 'esm']) fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(
  'lib/index.js',
  "// 历史 CommonJS 路径复用统一的编辑器模块。\nmodule.exports = require('../dist/lib/index.js');\n",
);
fs.writeFileSync(
  'lib/index.css',
  '/* 兼容旧项目的手动样式引入。 */\n@import "../dist/index.css";\n',
);
fs.writeFileSync(
  'esm/basic.mjs',
  "// 旧路径只转发，不重复初始化注册中心。\nexport * from '../dist/esm/index.mjs';\nexport { default } from '../dist/esm/index.mjs';\n",
);
fs.writeFileSync(
  'esm/basic.d.mts',
  "export * from '../index.js';\nexport { default } from '../index.js';\n",
);
