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
# 每个用例指定打包入口、页面通过标记和虚拟时间预算。浏览器启动与断言分别检查，
# 运行失败时打印用例名和页面记录的错误，便于在临时目录清理后定位具体断言。
verify_page() {
  local entry="$1" expected="$2" budget="$3"
  local page="$entry.html" result="$entry-result.html"
  printf '<!doctype html><meta charset="utf-8"><main id="root"></main><script src="./dist/%s.js"></script>\n' "$entry" > "$page"
  node "$browser_runner" "$chrome_bin" "$page" "$budget" > "$result"
  if ! grep -q "data-verified=\"$expected\"" "$result"; then
    printf '消费端用例 %s 未返回通过标记 %s\n' "$entry" "$expected" >&2
    grep -o 'data-error="[^"]*' "$result" >&2 || true
    return 1
  fi
}

# 保持原有用例顺序与等待时间。基础交互使用较短预算，涉及弹层或懒加载的用例单独延长。
verify_page main advanced-panel 3500
verify_page basic lazy-controls 3500
verify_page renderers renderers 3500
verify_page formula formula-editor 3500
verify_page visibility visibility-formula 3500
verify_page styles style-controls 5000
verify_page inputTable input-table 6000
verify_page events event-action 8000
verify_page theme theme 10000
verify_page color color 5000
verify_page compatibility compatibility 20000
