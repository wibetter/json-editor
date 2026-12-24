const assert = require('node:assert/strict');
const fs = require('node:fs');
const postcss = require('postcss');

// 检查消费者实际加载的样式，避免 Sass 编译或 CSS 压缩丢失变量。
const css = postcss.parse(
  fs.readFileSync('packages/json-editor/dist/index.css', 'utf8'),
);
const tokens = new Map();
// 只收集根作用域默认规则中的自定义属性，按输出顺序记录每个属性最后一次出现的值。
css.walkRules(/^:where\(:root/, (rule) => {
  // 去掉声明值两侧空白，保留 var() 引用，供后面的依赖检查使用。
  rule.walkDecls(/^--/, ({ prop, value }) => tokens.set(prop, value.trim()));
});

/**
 * 断言颜色别名及其 RGB 通道都引用同一个目标色的对应属性。
 * 比较原始 var() 表达式可以发现默认颜色相同但换色后无法联动的硬编码值。
 *
 * @param name 待检查的颜色别名，包含前导双连字符，不带 -rgb 后缀。
 * @param target 别名应引用的目标属性名，通道检查会自动为两端补上 -rgb。
 * @throws 任一引用缺失或指向错误的目标时，断言报告具体的属性名。
 */
function reference(name, target) {
  for (const suffix of ['', '-rgb']) {
    assert.equal(
      tokens.get(name + suffix),
      'var(' + target + suffix + ')',
      name + suffix,
    );
  }
}

// 按每两位一个通道将 Hex 转为十进制，与同级 -rgb 变量逐项核对。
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
  '-hover': 5,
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
// 扫描实际消费品牌色的样式声明，检查嵌入背景、边框或复合表达式中的变量是否有定义。
css.walkDecls(({ prop, value }) => {
  if (prop.startsWith('--')) return;
  for (const [, name] of value.matchAll(
    /var\((--(?:brand-color|color-(?:button-primary|\w+-brand))[\w-]*)/g,
  )) {
    assert.ok(tokens.has(name), '未定义的变量 ' + name);
  }
});

const {
  brandVariables,
  primaryButtonVariables,
  setBrandColor,
} = require('../packages/json-editor/src/utils/colorHelper');
// 静态蓝色色阶与运行时生成的默认色阶需一致，忽略 CSS 压缩造成的空格差异。
const blue = brandVariables('#1890ff');
for (const [name, value] of Object.entries(blue)) {
  if (name.startsWith('--brand-color-')) {
    assert.equal(tokens.get(name).replace(/\s/g, ''), value.replace(/\s/g, ''));
  }
}
assert.equal(
  brandVariables('#ffe')['--brand-color-hover'],
  'var(--brand-color-7)',
);
assert.equal(brandVariables('rgb(256,0,0)'), null);
assert.equal(primaryButtonVariables('var(--invalid)'), null);
assert.equal(
  primaryButtonVariables('#ffe')['--color-button-primary-color'],
  '#333333',
);
// Node 测试环境没有 document，全局主题入口应安全跳过样式写入。
assert.doesNotThrow(() => setBrandColor('#333'));

const {
  palette,
} = require('../packages/json-editor/src/components/ThemeColorPicker/palette');
// 取色面板的每一个预设色块都应在默认主题中找到颜色，避免没有宿主主题时出现空白项。
for (const group of palette) {
  for (const row of group.rows) {
    for (const [, name] of row.colors) {
      assert.ok(tokens.has(name), '色板缺少默认值 ' + name);
    }
  }
}
