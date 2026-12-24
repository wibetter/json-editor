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
const useWorktree = process.argv.includes('--worktree');
const revision = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
const sourceLabel = useWorktree ? revision + '+worktree' : revision;
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'json-editor-release-'));
const source = path.join(temp, 'source');
const packages = ['json-utils', 'json-editor', 'json-schema-editor'];
const registry = 'https://registry.npmjs.org/';

// 用文件传递二进制补丁，避免大型变更超出子进程的 stdout 缓冲区。
// 对 HEAD 的差异包含已暂存和未暂存的修改，不读取未跟踪文件，也不写入原仓库的索引。
function applyWorktreeChanges() {
  const patch = path.join(temp, 'worktree.patch');
  execFileSync('git', [
    'diff', '--binary', '--no-color', '--no-ext-diff', '--no-textconv',
    '--src-prefix=a/', '--dst-prefix=b/', '--output=' + patch, revision, '--',
  ], { cwd: root });
  if (fs.statSync(patch).size) {
    execFileSync('git', ['apply', '--whitespace=nowarn', patch], { cwd: source });
  }
}

// 在安装依赖前指出尚未提交的版本变更，避免构建并尝试发布旧版本。
function checkReleaseVersions() {
  const mismatches = [];
  for (const name of packages) {
    const manifest = path.join('packages', name, 'package.json');
    const local = require(path.join(root, manifest));
    const committed = require(path.join(source, manifest));
    if (local.version !== committed.version) {
      mismatches.push(`${local.name}  HEAD ${committed.version}，工作区 ${local.version}`);
    }
  }
  if (mismatches.length) {
    throw new Error([
      '发布使用本地 Git HEAD，以下子包的版本与工作区不一致：',
      ...mismatches,
      '请先提交待发布的改动，或在命令后加上 -- --worktree 使用工作区内容。',
    ].join('\n'));
  }
}

/**
 * 在隔离的发布源码目录中运行 npm，直接显示构建和发布日志。
 */
function npm(args) {
  return execFileSync(process.execPath, [process.env.npm_execpath, ...args], {
    cwd: source, stdio: 'inherit',
  });
}

/**
 * 计算 tarball 字节内容的 SHA-512 完整性摘要，返回 npm dist.integrity 使用的格式。
 */
function integrity(file) {
  return 'sha512-' + crypto.createHash('sha512').update(fs.readFileSync(file)).digest('base64');
}

function npmView(spec, field) {
  const result = spawnSync(process.execPath, [
    process.env.npm_execpath, 'view', spec, field, '--json', '--registry', registry,
  ], { cwd: source, encoding: 'utf8' });
  if (result.error) throw result.error;
  const output = result.stdout.trim();
  const data = output && JSON.parse(output);
  if (result.status === 0 && data) return data;
  if (result.status !== 0 && data?.error?.code === 'E404') return null;
  const detail = result.stderr.trim() || data?.error?.code || 'empty npm response';
  throw new Error(`Unable to verify ${spec} ${field}: ${detail}`);
}

// npm 8 查询不存在的具体版本时可能成功退出且没有输出。先确认版本列表，
// 只有确定版本不存在时才允许发布，已存在的版本必须能读到摘要。
function publishedIntegrity({ name, version, spec }) {
  const versions = npmView(name, 'versions');
  if (versions === null) return null;
  if (!Array.isArray(versions)) throw new Error('Invalid npm versions for ' + name);
  if (!versions.includes(version)) return null;
  const remote = npmView(spec, 'dist.integrity');
  if (typeof remote !== 'string' || !remote) throw new Error('Missing npm integrity for ' + spec);
  return remote;
}

try {
  execFileSync('git', ['clone', '--quiet', '--no-checkout', '--local', root, source]);
  execFileSync('git', ['checkout', '--quiet', '--detach', revision], { cwd: source });
  console.log('Release source:', sourceLabel);
  if (useWorktree) applyWorktreeChanges();
  else checkReleaseVersions();
  npm(['ci', '--no-audit', '--no-fund']);
  npm(['run', 'check:workspace-deps']);
  // 两个编辑器在自己的构建任务中清理 dist。工具包没有清理步骤，在临时副本中先清空其输出。
  fs.rmSync(path.join(source, 'packages', 'json-utils', 'dist'), { recursive: true, force: true });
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
    const { name: packageName, version } = pkg;
    return { name: packageName, version, spec: packageName + '@' + version, file, integrity: integrity(file) };
  });
  for (const artifact of artifacts) {
    if (integrity(artifact.file) !== artifact.integrity) throw new Error('Artifact changed: ' + artifact.spec);
    console.log(sourceLabel, artifact.spec, artifact.integrity);
  }
  if (process.argv.includes('--publish')) {
    const pending = artifacts.filter((artifact) => {
      const remote = publishedIntegrity(artifact);
      if (remote && remote !== artifact.integrity) throw new Error('Version already published with different contents: ' + artifact.spec);
      return !remote;
    });
    for (const artifact of pending) npm(['publish', artifact.file, '--access', 'public', '--registry', registry]);
  }
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}
