const path = require('node:path');
const { spawnSync } = require('node:child_process');

// 发布前的浏览器查找仅依赖 Node，直接运行即可，无需加载任一工作区的 TypeScript 配置。
require('./consumer-chrome.cjs');

for (const [workspace, test] of [
  ['json-utils', 'conversion.cjs'],
  ['json-utils', 'equality.cjs'],
  ['json-editor', 'field-store.cjs'],
  ['json-editor', 'field-interactions.cjs'],
  ['json-editor', 'editor-cache.cjs'],
  ['json-editor', 'expression.cjs'],
  ['json-editor', 'event-action.cjs'],
  ['json-editor', 'theme.cjs'],
  ['json-schema-editor', 'schema-store.cjs'],
  ['json-schema-editor', 'demo-types.cjs'],
  ['json-schema-editor', '../packages/json-schema-editor/tests/lock-status.cjs'],
]) {
  const result = spawnSync(process.execPath, [
    '-r', 'ts-node/register/transpile-only',
    '-r', 'tsconfig-paths/register',
    path.join(__dirname, test),
  ], {
    stdio: 'inherit',
    env: {
      ...process.env,
      TS_NODE_PROJECT: path.resolve('packages', workspace, 'tsconfig.json'),
      TS_NODE_COMPILER_OPTIONS: JSON.stringify({ module: 'CommonJS' }),
    },
  });
  if (result.status !== 0) process.exitCode = 1;
}
