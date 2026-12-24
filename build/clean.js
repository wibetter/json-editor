'use strict';
const fs = require('node:fs');

// 仅清理编辑器工作区的生成目录，避免旧哈希分块进入 npm 包。执行前校验当前包，保护其他目录。
if (
  !['@wibetter/json-editor', '@wibetter/json-schema-editor'].includes(
    JSON.parse(fs.readFileSync('package.json', 'utf8')).name,
  )
)
  throw Error('请从编辑器子包执行构建');
fs.rmSync('dist', { recursive: true, force: true });
