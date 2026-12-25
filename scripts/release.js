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
const publish = process.argv.includes('--publish');
const revision = execFileSync('git', ['rev-parse', 'HEAD'], { cwd: root, encoding: 'utf8' }).trim();
const sourceLabel = useWorktree ? revision + '+worktree' : revision;
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'json-editor-release-'));
const source = path.join(temp, 'source');
const packages = ['json-utils', 'json-editor', 'json-schema-editor'];
const registry = 'https://registry.npmjs.org/';

// 发布前会在副本中改写版本，打包时必须读取新内容，不能复用 require 的 JSON 缓存。
function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

// npm 优先使用 shrinkwrap。只检查当前目录，docs 的独立锁文件不能用于安装根工作区。
function findLockfile(directory) {
  return ['npm-shrinkwrap.json', 'package-lock.json'].find(file => fs.existsSync(path.join(directory, file)));
}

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
    const local = readJson(path.join(root, manifest));
    const committed = readJson(path.join(source, manifest));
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

// 先算出所有目标版本，再更新相互引用的包，包括编辑器之间的开发依赖。
function preparePatchRelease() {
  const versions = new Map();
  for (const name of packages) {
    const pkg = readJson(path.join(source, 'packages', name, 'package.json'));
    const match = /^(\d+\.\d+)\.(\d+)$/.exec(pkg.version);
    if (!match) throw new Error(`无法自动递增 ${pkg.name} 的版本 ${pkg.version}，需要 x.y.z 格式`);
    const next = match[1] + '.' + (Number(match[2]) + 1);
    versions.set(pkg.name, next);
    console.log(`${pkg.name}: ${pkg.version} -> ${next}`);
  }

  function updateDependencies(deps) {
    for (const [name, range] of Object.entries(deps || {})) {
      if (!versions.has(name)) continue;
      const match = /^([~^]?)\d+\.\d+\.\d+$/.exec(range);
      if (match) deps[name] = match[1] + versions.get(name);
    }
  }

  function updatePackage(pkg, name) {
    if (!versions.has(name)) throw new Error('未知工作区包 ' + name);
    pkg.version = versions.get(name);
    for (const section of ['dependencies', 'devDependencies', 'peerDependencies', 'optionalDependencies']) {
      updateDependencies(pkg[section]);
    }
  }

  // 分别修改两份文件中的版本字段，避免用 HEAD 覆盖工作区尚未提交的其他配置。
  function plan(directory) {
    const changes = [];
    function load(relative) {
      const file = path.join(directory, relative);
      const original = fs.readFileSync(file, 'utf8');
      const data = JSON.parse(original);
      changes.push({ file, original, data });
      return data;
    }
    const lockfile = findLockfile(directory);
    const lock = lockfile && load(lockfile);
    for (const name of packages) {
      const workspace = 'packages/' + name;
      const pkg = load(workspace + '/package.json');
      updatePackage(pkg, pkg.name);
      if (!lock) continue;
      if (lock.packages?.[workspace]) updatePackage(lock.packages[workspace], pkg.name);
      // npm 锁文件 v2 还在 dependencies 中保留一份内部引用，version 本身是 file: 链接。
      updateDependencies(lock.dependencies?.[pkg.name]?.requires);
    }
    return () => {
      for (const { file, original } of changes) {
        if (fs.readFileSync(file, 'utf8') !== original) {
          throw new Error('发布期间文件已修改，未写回版本，请核对 ' + file);
        }
      }
      for (const { file, data } of changes) {
        fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
      }
    };
  }

  const saveWorkspace = plan(root);
  const saveSource = plan(source);
  saveSource();
  return saveWorkspace;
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
  const saveWorkspace = publish && preparePatchRelease();
  // 工作区补丁可能增加或删除锁文件。只根据最终发布副本选择命令，ci 校验失败仍然终止。
  const lockfile = findLockfile(source);
  const install = lockfile ? ['ci'] : ['install', '--no-package-lock'];
  console.log(`Release dependencies: ${lockfile || 'no lockfile'} -> npm ${install.join(' ')}`);
  npm([...install, '--no-audit', '--no-fund']);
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
    const pkg = readJson(path.join(source, 'packages', name, 'package.json'));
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
  if (publish) {
    const pending = artifacts.filter((artifact) => {
      const remote = publishedIntegrity(artifact);
      if (remote && remote !== artifact.integrity) throw new Error('Version already published with different contents: ' + artifact.spec);
      return !remote;
    });
    for (const artifact of pending) npm(['publish', artifact.file, '--access', 'public', '--registry', registry]);
    saveWorkspace();
    console.log('发布版本已写回工作区，请提交相应的版本改动。');
  }
} finally {
  fs.rmSync(temp, { recursive: true, force: true });
}
