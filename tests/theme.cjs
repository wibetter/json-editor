const assert = require('node:assert/strict');
const fs = require('node:fs');
const postcss = require('postcss');

// 检查消费者实际加载的样式，避免 Sass 编译或 CSS 压缩丢失变量。
const css = postcss.parse(
  fs.readFileSync('packages/json-editor/lib/index.css', 'utf8'),
);
const tokens = new Map();
css.walkRules(':where(:root)', (rule) => {
  rule.walkDecls(/^--/, ({ prop, value }) => tokens.set(prop, value.trim()));
});

function reference(name, target) {
  for (const suffix of ['', '-rgb']) {
    assert.equal(
      tokens.get(name + suffix),
      'var(' + target + suffix + ')',
      name + suffix,
    );
  }
}

for (let i = 1; i <= 10; i++) {
  const name = '--brand-color-' + i;
  const hex = tokens.get(name);
  assert.match(hex, /^#[a-f\d]{6}$/i);
  assert.deepEqual(
    tokens
      .get(name + '-rgb')
      .split(',')
      .map(Number),
    hex.match(/\w\w/g).map((channel) => parseInt(channel, 16)),
  );
}
for (const [suffix, level] of Object.entries({
  '': 6,
  '-hover': 7,
  '-shade': 7,
  '-tint': 1,
  '-tint-light': 2,
  '-disabled': 3,
})) {
  reference('--brand-color' + suffix, '--brand-color-' + level);
  for (const role of ['text', 'bg', 'border', 'icon']) {
    reference('--color-' + role + '-brand' + suffix, '--brand-color' + suffix);
  }
}
reference('--color-text-brand-link', '--brand-color-shade');
reference('--color-button-primary', '--brand-color');
reference('--color-button-primary-active', '--brand-color-shade');
for (const [name, value] of tokens) {
  const target = /^var\(\s*(--[\w-]+)\s*\)$/.exec(value);
  if (target) assert.ok(tokens.has(target[1]), name + ' -> ' + target[1]);
}

assert.equal(tokens.get('--brand-color-6'), '#1890ff');
css.walkDecls(({ prop, value }) => {
  if (prop.startsWith('--')) return;
  for (const [, name] of value.matchAll(
    /var\((--(?:brand-color|color-(?:button-primary|\w+-brand))[\w-]*)/g,
  )) {
    assert.ok(tokens.has(name), '未定义的变量 ' + name);
  }
});
