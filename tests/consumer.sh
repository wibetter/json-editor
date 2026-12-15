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
npm install --ignore-scripts --no-audit --no-fund ./*.tgz @types/react@16 "react@${REACT_VERSION:-16.14.0}" "react-dom@${REACT_VERSION:-16.14.0}"
cp "$root/tests/consumer.tsx" .
"$root/node_modules/.bin/tsc" --noEmit --strict --types react --target es2020 --moduleResolution node --jsx react consumer.tsx
cp "$root/tests/consumer-color.js" "$root/tests/consumer-theme.js" "$root/tests/consumer-browser.js" "$root/tests/consumer-basic.js" "$root/tests/consumer-formula.js" "$root/tests/consumer-visibility.js" "$root/tests/consumer-style.js" "$root/tests/consumer-input-table.js" .
cp "$root/tests/consumer-event-action.js" .
node "$root/tests/bundle-consumer.cjs"
echo '<!doctype html><meta charset="utf-8"><main id="root"></main><script src="./dist/main.js"></script>' > index.html
"${CHROME_BIN:-google-chrome}" --headless --disable-gpu --no-first-run --user-data-dir="$consumer/profile" --virtual-time-budget=3500 --dump-dom "file://$consumer/index.html" > result.html
grep -q 'data-verified="advanced-panel"' result.html
sed 's|dist/main.js|dist/basic.js|' index.html > basic.html
"${CHROME_BIN:-google-chrome}" --headless --disable-gpu --no-first-run --user-data-dir="$consumer/basic-profile" --virtual-time-budget=3500 --dump-dom "file://$consumer/basic.html" > basic-result.html
grep -q 'data-verified="lazy-controls"' basic-result.html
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
"${CHROME_BIN:-google-chrome}" --headless --disable-gpu --no-first-run --user-data-dir="$consumer/theme-profile" --virtual-time-budget=5000 --dump-dom "file://$consumer/theme.html" > theme-result.html
grep -q 'data-verified="theme"' theme-result.html

sed 's|dist/main.js|dist/color.js|' index.html > color.html
"${CHROME_BIN:-google-chrome}" --headless --disable-gpu --no-first-run --user-data-dir="$consumer/color-profile" --virtual-time-budget=5000 --dump-dom "file://$consumer/color.html" > color-result.html
grep -q 'data-verified="color"' color-result.html
