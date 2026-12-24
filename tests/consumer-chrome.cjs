const assert = require('node:assert/strict');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { candidates } = require('../scripts/consumer-chrome');

// 在同一台机器上分别检查两个系统的候选路径。普通 npm test 不需要安装浏览器，
// 实际启动和 DOM 断言由 test:consumer 在打包后的消费项目里执行。
const env = { HOME: '/home/test', PATH: ['/custom tools', '/bin'].join(path.delimiter) };
const mac = candidates(env, 'darwin');
const linux = candidates(env, 'linux');
assert.ok(mac.includes('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'));
assert.ok(mac.includes(path.join(env.HOME, 'Applications/Chromium.app/Contents/MacOS/Chromium')));
assert.ok(linux.includes('/usr/bin/google-chrome'));
assert.ok(linux.includes('/snap/bin/chromium'));
assert.equal(linux[0], path.resolve('/custom tools', 'chrome-headless-shell'));
assert.ok(linux.includes(path.resolve('/custom tools', 'google-chrome')));

// 显式配置不能回退到其他浏览器。相对路径应在切换到临时目录之前固定下来。
assert.deepEqual(candidates({ ...env, CHROME_BIN: './my chrome' }), [path.resolve('my chrome')]);
assert.deepEqual(candidates({ ...env, CHROME_BIN: 'my-chrome' }), [
  path.resolve('/custom tools', 'my-chrome'), path.resolve('/bin', 'my-chrome'),
]);

// 把普通文件的子路径作为无效浏览器地址，保证任何机器上都不存在该文件。
// 从发布入口检查失败时机，防止缺少浏览器时又开始克隆、安装和编译。
const invalid = path.join(__filename, 'missing chrome');
const result = spawnSync(process.execPath, [require.resolve('../scripts/release.js')], {
  env: { ...process.env, CHROME_BIN: invalid }, encoding: 'utf8', timeout: 5000,
});
assert.equal(result.status, 1, result.stderr);
assert.match(result.stderr, /CHROME_BIN/);
assert.ok(result.stderr.includes(invalid));
assert.doesNotMatch(result.stdout, /Release source/);
