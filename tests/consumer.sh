#!/usr/bin/env bash
set -euo pipefail
root=$(pwd)
consumer=$(mktemp -d)
trap 'rm -rf "$consumer"' EXIT
if [[ $# -eq 1 ]]; then
  cp "$1"/*.tgz "$consumer/"
else
  npm pack --workspaces --pack-destination "$consumer"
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
cp "$root/tests/consumer-color.js" "$root/tests/consumer-theme.js" "$root/tests/consumer-browser.js" "$root/tests/consumer-basic.js" "$root/tests/consumer-formula.js" "$root/tests/consumer-visibility.js" "$root/tests/consumer-style.js" "$root/tests/consumer-input-table.js" .
cp "$root/tests/consumer-event-action.js" "$root/tests/consumer-compatibility.js" "$root/tests/consumer-switch.js" "$root/tests/consumer-renderers.js" .
node "$root/tests/bundle-consumer.cjs"
echo '<!doctype html><meta charset="utf-8"><main id="root"></main><script src="./dist/main.js"></script>' > index.html
"${CHROME_BIN:-google-chrome}" --headless --disable-gpu --no-first-run --user-data-dir="$consumer/profile" --virtual-time-budget=3500 --dump-dom "file://$consumer/index.html" > result.html
grep -q 'data-verified="advanced-panel"' result.html
sed 's|dist/main.js|dist/basic.js|' index.html > basic.html
"${CHROME_BIN:-google-chrome}" --headless --disable-gpu --no-first-run --user-data-dir="$consumer/basic-profile" --virtual-time-budget=3500 --dump-dom "file://$consumer/basic.html" > basic-result.html
grep -q 'data-verified="lazy-controls"' basic-result.html
sed 's|dist/main.js|dist/renderers.js|' index.html > renderers.html
"${CHROME_BIN:-google-chrome}" --headless --disable-gpu --no-first-run --user-data-dir="$consumer/renderers-profile" --virtual-time-budget=3500 --dump-dom "file://$consumer/renderers.html" > renderers-result.html
grep -q 'data-verified="renderers"' renderers-result.html || { grep -o 'data-error="[^"]*"' renderers-result.html; exit 1; }
sed 's|dist/main.js|dist/formula.js|' index.html > formula.html
"${CHROME_BIN:-google-chrome}" --headless --disable-gpu --no-first-run --user-data-dir="$consumer/formula-profile" --virtual-time-budget=3500 --dump-dom "file://$consumer/formula.html" > formula-result.html
grep -q 'data-verified="formula-editor"' formula-result.html
sed 's|dist/main.js|dist/visibility.js|' index.html > visibility.html
"${CHROME_BIN:-google-chrome}" --headless --disable-gpu --no-first-run --user-data-dir="$consumer/visibility-profile" --virtual-time-budget=3500 --dump-dom "file://$consumer/visibility.html" > visibility-result.html
grep -q 'data-verified="visibility-formula"' visibility-result.html

sed 's|dist/main.js|dist/styles.js|' index.html > styles.html
"${CHROME_BIN:-google-chrome}" --headless --disable-gpu --no-first-run --user-data-dir="$consumer/styles-profile" --virtual-time-budget=5000 --dump-dom "file://$consumer/styles.html" > styles-result.html
grep -q 'data-verified="style-controls"' styles-result.html

sed 's|dist/main.js|dist/inputTable.js|' index.html > input-table.html
"${CHROME_BIN:-google-chrome}" --headless --disable-gpu --no-first-run --user-data-dir="$consumer/input-table-profile" --virtual-time-budget=6000 --dump-dom "file://$consumer/input-table.html" > input-table-result.html
grep -q 'data-verified="input-table"' input-table-result.html

sed 's|dist/main.js|dist/events.js|' index.html > events.html
"${CHROME_BIN:-google-chrome}" --headless --disable-gpu --no-first-run --user-data-dir="$consumer/events-profile" --virtual-time-budget=8000 --dump-dom "file://$consumer/events.html" > events-result.html
grep -q 'data-verified="event-action"' events-result.html

sed 's|dist/main.js|dist/theme.js|' index.html > theme.html
"${CHROME_BIN:-google-chrome}" --headless --disable-gpu --no-first-run --user-data-dir="$consumer/theme-profile" --virtual-time-budget=10000 --dump-dom "file://$consumer/theme.html" > theme-result.html
grep -q 'data-verified="theme"' theme-result.html

sed 's|dist/main.js|dist/color.js|' index.html > color.html
"${CHROME_BIN:-google-chrome}" --headless --disable-gpu --no-first-run --user-data-dir="$consumer/color-profile" --virtual-time-budget=5000 --dump-dom "file://$consumer/color.html" > color-result.html
grep -q 'data-verified="color"' color-result.html

# 两个构建入口都要等待菜单、确认框和按需源码编辑器挂载，为新增的交互检查预留虚拟时间。
sed 's|dist/main.js|dist/compatibility.js|' index.html > compatibility.html
"${CHROME_BIN:-google-chrome}" --headless --disable-gpu --no-first-run --user-data-dir="$consumer/compatibility-profile" --virtual-time-budget=20000 --dump-dom "file://$consumer/compatibility.html" > compatibility-result.html
grep -q 'data-verified="compatibility"' compatibility-result.html || { grep -o 'data-error="[^"]*"' compatibility-result.html; exit 1; }
