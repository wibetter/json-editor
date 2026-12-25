'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { execFileSync, spawnSync } = require('node:child_process');

// 在独立的 Git 仓库运行真实发布脚本。npm 命令只模拟本地文件读写，不接触注册表。
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'json-editor-release-test-'));
const git = (...args) => execFileSync('git', args, { cwd: root, encoding: 'utf8' });
const commit = () => git('-c', 'user.name=Test', '-c', 'user.email=test@example.invalid', 'commit', '--no-gpg-sign', '-qm', 'fixture');
const read = file => JSON.parse(fs.readFileSync(path.join(root, file), 'utf8'));
const write = (file, value) => fs.writeFileSync(path.join(root, file), JSON.stringify(value, null, 2) + '\n');
const packages = ['json-utils', 'json-editor', 'json-schema-editor'];
const manifest = name => 'packages/' + name + '/package.json';
const npm = path.join(root, 'npm.cjs');
const log = path.join(root, 'commands.jsonl');

function run(args, fail = '') {
  fs.writeFileSync(log, '');
  const result = spawnSync(process.execPath, ['scripts/release.js', ...args], {
    cwd: root, encoding: 'utf8',
    env: { ...process.env, npm_execpath: npm, TEST_LOG: log, TEST_FAIL: fail },
  });
  assert.equal(result.status, fail ? 1 : 0, result.stdout + result.stderr);
  return fs.readFileSync(log, 'utf8').trim().split('\n').map(line => JSON.parse(line));
}

try {
  fs.mkdirSync(path.join(root, 'scripts'));
  fs.copyFileSync(path.join(__dirname, '../scripts/release.js'), path.join(root, 'scripts/release.js'));
  fs.writeFileSync(npm, `
    const fs = require('node:fs');
    const path = require('node:path');
    const [cmd, ...args] = process.argv.slice(2);
    const event = { cmd, args };
    if (cmd === 'ci' || cmd === 'install') {
      fs.mkdirSync('node_modules/figlet/fonts', { recursive: true });
      event.editor = JSON.parse(fs.readFileSync('packages/json-editor/package.json'));
      if (cmd === 'ci') {
        const file = fs.existsSync('npm-shrinkwrap.json') ? 'npm-shrinkwrap.json' : 'package-lock.json';
        event.lock = JSON.parse(fs.readFileSync(file));
      }
    }
    if (cmd === 'view') console.log('[]');
    if (cmd === 'pack') {
      const name = args[args.indexOf('-w') + 1].split('/')[1];
      const pkg = JSON.parse(fs.readFileSync('packages/' + name + '/package.json'));
      fs.writeFileSync(path.join(args.at(-1), 'wibetter-' + name + '-' + pkg.version + '.tgz'), pkg.name);
    }
    fs.appendFileSync(process.env.TEST_LOG, JSON.stringify(event) + '\\n');
    if (cmd === process.env.TEST_FAIL) process.exit(1);
  `);

  const versions = ['1.2.9', '2.3.4', '3.0.0'];
  const lock = { lockfileVersion: 2, packages: {}, dependencies: {} };
  packages.forEach((name, i) => {
    fs.mkdirSync(path.join(root, 'packages', name), { recursive: true });
    const pkg = {
      name: '@wibetter/' + name, version: versions[i],
      publishConfig: { registry: 'https://registry.npmjs.org/', access: 'public' },
    };
    if (i === 1) {
      pkg.dependencies = { '@wibetter/json-utils': '1.2.9', react: '^18.0.0' };
      pkg.devDependencies = { '@wibetter/json-schema-editor': '3.0.0' };
    }
    if (i === 2) pkg.dependencies = { '@wibetter/json-editor': '^2.3.4' };
    write(manifest(name), pkg);
    lock.packages['packages/' + name] = pkg;
    lock.dependencies[pkg.name] = {
      version: 'file:packages/' + name, requires: { ...pkg.dependencies, ...pkg.devDependencies },
    };
  });
  write('package-lock.json', lock);
  fs.mkdirSync(path.join(root, 'docs'));
  write('docs/package-lock.json', { lockfileVersion: 3 });
  git('init', '--quiet');
  git('add', '.');
  commit();

  const before = git('diff', 'HEAD');
  const verify = run([]);
  assert.equal(verify[0].cmd, 'ci');
  assert.deepEqual(run(['--publish'], 'ci').map(event => event.cmd), ['ci']);
  assert.equal(verify[0].editor.version, '2.3.4');
  assert.equal(verify.some(({ cmd }) => cmd === 'view' || cmd === 'publish'), false);
  assert.equal(git('diff', 'HEAD'), before);

  const editor = manifest('json-editor');
  write(editor, { ...read(editor), description: '工作区改动' });
  const local = git('diff', 'HEAD');
  const failed = run(['--publish', '--worktree'], 'publish');
  assert.equal(failed[0].editor.description, '工作区改动');
  assert.equal(failed[0].editor.version, '2.3.5');
  assert.equal(failed.at(-1).cmd, 'publish');
  assert.equal(git('diff', 'HEAD'), local);

  const published = run(['--publish']);
  assert.equal(published[0].editor.description, undefined);
  assert.equal(read(editor).description, '工作区改动');
  assert.deepEqual(published[0].editor.dependencies, { '@wibetter/json-utils': '1.2.10', react: '^18.0.0' });
  assert.equal(published[0].editor.devDependencies['@wibetter/json-schema-editor'], '3.0.1');
  const next = ['1.2.10', '2.3.5', '3.0.1'];
  assert.deepEqual(packages.map(name => read(manifest(name)).version), next);
  const updated = read('package-lock.json');
  assert.deepEqual(published[0].lock, updated);
  assert.equal(updated.packages['packages/json-editor'].version, '2.3.5');
  assert.equal(updated.dependencies['@wibetter/json-schema-editor'].requires['@wibetter/json-editor'], '^2.3.5');
  assert.deepEqual(
    published.filter(e => e.cmd === 'publish').map(e => path.basename(e.args[0])),
    packages.map((name, i) => 'wibetter-' + name + '-' + next[i] + '.tgz'),
  );

  // 工作区模式以未提交的新版本为起点。lockfileVersion 3 没有旧版 dependencies 区域。
  write('package-lock.json', { lockfileVersion: 3, packages: updated.packages });
  const worktree = run(['--publish', '--worktree']);
  assert.equal(worktree[0].editor.description, '工作区改动');
  assert.equal(worktree[0].editor.version, '2.3.6');
  assert.deepEqual(worktree[0].lock, read('package-lock.json'));
  assert.equal(worktree[0].lock.packages['packages/json-editor'].dependencies['@wibetter/json-utils'], '1.2.11');

  // 根据副本选安装命令。未提交的根锁文件删除只影响 --worktree，docs 的锁文件独立。
  fs.unlinkSync(path.join(root, 'package-lock.json'));
  const noLock = run(['--worktree']);
  assert.equal(noLock[0].cmd, 'install');
  assert.ok(noLock[0].args.includes('--no-package-lock'));
  git('add', '-u');
  commit();
  const withoutLock = run(['--publish']);
  assert.equal(withoutLock[0].cmd, 'install');
  assert.equal(withoutLock[0].editor.version, '2.3.7');
  assert.equal(read(editor).version, '2.3.7');
  assert.equal(fs.existsSync(path.join(root, 'package-lock.json')), false);

  write('npm-shrinkwrap.json', updated);
  git('add', 'npm-shrinkwrap.json');
  const shrinkwrap = run(['--publish', '--worktree']);
  assert.equal(shrinkwrap[0].cmd, 'ci');
  assert.equal(shrinkwrap[0].lock.packages['packages/json-editor'].version, '2.3.8');
  assert.deepEqual(shrinkwrap[0].lock, read('npm-shrinkwrap.json'));
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}
