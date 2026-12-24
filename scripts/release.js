'use strict';
/**
 * 主要作用：
 * 自动完成构建、测试、打包、验证和 npm 发布。
 * 使用阶段：发布
 */
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { execFileSync, spawnSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
// 在创建发布副本、安装依赖和编译前先验证无头浏览器。预检脚本只依赖 Node，
// 标准输出仅包含解析后的绝对路径，错误信息直接传到终端，避免被 npm 调用栈淹没。
const browser = spawnSync(process.execPath, [path.join(__dirname, 'consumer-chrome.js'), '--check'], {
  cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit'],
});
if (browser.error) throw browser.error;
if (browser.status !== 0) process.exit(browser.status || 1);
console.log('Consumer browser:', browser.stdout);

const revision = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'json-editor-release-'));
const source = path.join(temp, 'source');
const packages = ['json-utils', 'json-editor', 'json-schema-editor'];
const registry = 'https://registry.npmjs.org/';

/**
 * 在隔离的发布源码目录中运行 npm。args 指定子命令与参数，options 可覆盖默认子进程配置。
 */
function npm(args, options = {}) {
  return execFileSync(process.execPath, [process.env.npm_execpath, ...args], {
    cwd: source, stdio: 'inherit', ...options,
  });
}

/**
 * 计算 tarball 字节内容的 SHA-512 完整性摘要，返回 npm dist.integrity 使用的格式。
 */
function integrity(file) {
  return 'sha512-' + crypto.createHash('sha512').update(fs.readFileSync(file)).digest('base64');
}

/**
 * 查询公共 npm 仓库中 spec 指定版本的完整性摘要。版本不存在时返回 null，其他查询失败会中止发布流程。
 */
function publishedIntegrity(spec) {
  const result = spawnSync(process.execPath, [
    process.env.npm_execpath, 'view', spec, 'dist.integrity', '--json', '--registry', registry,
  ], { cwd: source, encoding: 'utf8' });
  if (result.status === 0) return JSON.parse(result.stdout);
  if (result.stdout && JSON.parse(result.stdout).error?.code === 'E404') return null;
  throw new Error('Unable to verify published version of ' + spec + ': ' + result.stderr);
}

try {
  execFileSync('git', ['clone', '--quiet', '--no-checkout', '--local', root, source]);
  execFileSync('git', ['checkout', '--quiet', '--detach', revision], { cwd: source });
  console.log('Release source:', revision);
  npm(['ci', '--no-audit', '--no-fund']);
  npm(['run', 'check:workspace-deps']);
  for (const name of packages) {
    fs.rmSync(path.join(source, 'packages', name, name === 'json-utils' ? 'dist' : 'lib'), { recursive: true, force: true });
  }
  const font = path.join(source, 'node_modules/figlet/fonts/lean.flf');
  if (!fs.existsSync(font)) fs.symlinkSync('Lean.flf', font);
  npm(['run', 'build:packages']);
  npm(['run', 'typecheck']);
  npm(['test']);
  npm(['run', 'build:demo']);

  const artifacts = packages.map((name) => {
    const pkg = require(path.join(source, 'packages', name, 'package.json'));
    if (pkg.publishConfig.registry !== registry || pkg.publishConfig.access !== 'public') {
      throw new Error('Unexpected publish target: ' + pkg.name);
    }
    // 打包刚刚验证的同一份产物，避免 prepack 重新编译后产生不同的分块。
    npm(['pack', '--ignore-scripts', '-w', pkg.name, '--pack-destination', temp]);
    const file = path.join(temp, pkg.name.replace(/^@/, '').replace('/', '-') + '-' + pkg.version + '.tgz');
    return { spec: pkg.name + '@' + pkg.version, file, integrity: integrity(file) };
  });
  // 使用通过预检的同一浏览器。临时副本的工作目录和 npm 注入的 PATH 可能与仓库不同。
  npm(['run', 'test:consumer', '--', temp], {
    env: { ...process.env, CHROME_BIN: browser.stdout },
  });
  for (const artifact of artifacts) {
    if (integrity(artifact.file) !== artifact.integrity) throw new Error('Artifact changed: ' + artifact.spec);
    console.log(revision, artifact.spec, artifact.integrity);
  }
  if (process.argv.includes('--publish')) {
    const pending = artifacts.filter((artifact) => {
      const remote = publishedIntegrity(artifact.spec);
      if (remote && remote !== artifact.integrity) throw new Error('Version already published with different contents: ' + artifact.spec);
      return !remote;
    });
    for (const artifact of pending) npm(['publish', artifact.file, '--access', 'public', '--registry', registry]);
  }
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}
