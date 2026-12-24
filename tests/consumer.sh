#!/usr/bin/env bash
set -euo pipefail
root=$(pwd)
# 独立运行 test:consumer 也要在打包前检查浏览器。先解析 CHROME_BIN 或自动检测路径，
# 避免后续切到临时项目后丢失相对路径。双引号保留 macOS 应用名称中的空格。
browser_runner="$root/scripts/consumer-chrome.js"
chrome_bin=$(node "$browser_runner" --check)
printf '消费端浏览器 %s\n' "$chrome_bin"

consumer=$(mktemp -d)
trap 'rm -rf "$consumer"' EXIT
if [[ $# -eq 1 ]]; then
  cp "$1"/*.tgz "$consumer/"
else
  # 独立运行时先准备当前源码对应的包。CI 和发布验证直接传入同一批压缩包，避免重复编译。
  npm run build:packages
  npm pack --ignore-scripts --workspaces --pack-destination "$consumer"
fi
cd "$consumer"
npm init -y >/dev/null
version=${REACT_VERSION:-16.14.0}
# 16.9 沿用 npm 默认解析。AntD 的 rc-dropdown 从 16.11 才满足严格 peer 检查。
install_flags=(--ignore-scripts --no-audit --no-fund)
if [[ "$version" != 16.9.* && "$version" != 16.10.* ]]; then
  install_flags+=(--strict-peer-deps)
fi
npm install "${install_flags[@]}" ./*.tgz "@types/react@${version%%.*}" "react@$version" "react-dom@$version"
node - <<'JS'
const assert = require('node:assert/strict');
const packages = Object.keys(require('./package-lock.json').packages);
if (process.env.npm_config_install_strategy === 'nested') {
  assert.ok(!packages.includes('node_modules/rc-switch'));
  assert.ok(packages.includes('node_modules/@wibetter/json-editor/node_modules/rc-switch'));
}
for (const name of ['react', 'react-dom']) {
  assert.deepEqual(packages.filter(p => p.endsWith('/node_modules/' + name) || p === 'node_modules/' + name), ['node_modules/' + name]);
}
assert.ok(!packages.some(p => /node_modules\/(moment|braft-editor|braft-extensions)$/.test(p)));
JS
node "$root/tests/check-runtime-deps.cjs"
cp "$root/tests/consumer.tsx" .
"$root/node_modules/.bin/tsc" --noEmit --strict --types react --target es2020 --moduleResolution node --jsx react consumer.tsx
cp "$root"/tests/consumer-*.js .
node "$root/tests/bundle-consumer.cjs"
# 分块下载依赖真实时间。由同一无头浏览器逐页验证，避免虚拟时钟在异步 JS 到达前跑完。
node "$root/tests/consumer-pages.cjs" "$chrome_bin"
