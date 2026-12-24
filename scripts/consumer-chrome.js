'use strict';

// 发布预检与独立消费端测试共用同一套浏览器选择和启动参数，无需先安装工作区依赖。
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
const { execFile } = require('node:child_process');

/**
 * CHROME_BIN 可以是命令名、相对路径或含空格的绝对路径。显式指定时只检查该项，
 * 防止配置错误后悄悄换用其他版本。所有路径都在切入临时消费项目之前解析。
 */
function candidates(env = process.env, platform = process.platform) {
  const directories = (env.PATH || '').split(path.delimiter).filter(Boolean);
  const search = name => directories.map(dir => path.resolve(dir, name));
  if (env.CHROME_BIN) {
    return env.CHROME_BIN.includes('/') ? [path.resolve(env.CHROME_BIN)] : search(env.CHROME_BIN);
  }

  // 优先使用专用于命令行的 Headless Shell。保留 Linux CI 原有的 google-chrome 入口，
  // 同时覆盖常见发行版的 Chromium、Snap 以及 macOS 的系统和用户应用目录。
  const names = ['chrome-headless-shell', 'google-chrome', 'google-chrome-stable', 'chromium', 'chromium-browser', 'chrome'];
  const paths = names.flatMap(search);
  if (platform === 'darwin') {
    for (const dir of ['/Applications', path.join(env.HOME || os.homedir(), 'Applications')]) {
      for (const app of ['Google Chrome', 'Google Chrome for Testing', 'Chromium']) {
        paths.push(path.join(dir, app + '.app', 'Contents', 'MacOS', app));
      }
    }
  } else if (platform === 'linux') {
    for (const dir of ['/usr/bin', '/usr/local/bin', '/snap/bin']) {
      paths.push(...names.map(name => path.join(dir, name)));
    }
    paths.push('/opt/google/chrome/chrome');
  }
  return [...new Set(paths)];
}

/**
 * 预检和真实用例都使用独立的用户目录。虚拟时间控制页面定时器，另设真实超时，
 * 避免启动失败或进程卡住时无限等待。只将 DOM 写到标准输出，便于调用方检查标记。
 */
function dumpPage(browser, profile, url, budget) {
  return new Promise((resolve, reject) => {
    let shutdown;
    const child = execFile(browser, [
      '--headless', '--disable-gpu', '--no-first-run', '--disable-background-networking',
      '--user-data-dir=' + profile, '--virtual-time-budget=' + budget, '--dump-dom', url,
    ], { timeout: 30000, killSignal: 'SIGKILL', maxBuffer: 32 * 1024 * 1024 }, (error, html, stderr) => {
      clearTimeout(shutdown);
      if (error) {
        const reason = error.killed ? '浏览器运行超时' : error.message.split('\n')[0];
        reject(new Error([reason, stderr.trim().slice(-800)].filter(Boolean).join('\n')));
      } else {
        resolve(html);
      }
    });

    // 部分 macOS 桌面版 Chrome 输出完整 DOM 后仍驻留。等到末尾标签且输出稳定后，
    // 仅请求本次启动的进程正常退出。仍检查真实退出码，未输出完整页面时不提前终止。
    if (process.platform === 'darwin') {
      let tail = '';
      child.stdout.on('data', chunk => {
        clearTimeout(shutdown);
        tail = (tail + chunk).slice(-64);
        if (/<\/html>\s*$/i.test(tail)) {
          shutdown = setTimeout(() => child.kill('SIGTERM'), 500);
        }
      });
    }
  });
}

/**
 * 用本地页面实际执行 JavaScript，排除无执行权限、缺少运行库或无头模式无法启动的环境。
 * 自动检测时允许尝试后续候选，所有候选均失败时保留具体原因和配置提示。
 */
async function checkChrome() {
  const failures = [];
  for (const file of candidates()) {
    try {
      if (!fs.statSync(file).isFile()) continue;
      fs.accessSync(file, fs.constants.X_OK);
    } catch (error) {
      if (error.code !== 'ENOENT') failures.push(file + ' 无法执行');
      continue;
    }
    const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'json-editor-chrome-'));
    try {
      const url = 'data:text/html,' + encodeURIComponent('<body><script>document.body.textContent="ready"</script>');
      const html = await dumpPage(file, profile, url, 1000);
      if (html.includes('<body>ready</body>')) return file;
      failures.push(file + ' 未返回预期的页面内容');
    } catch (error) {
      failures.push(file + ' ' + error.message);
    } finally {
      fs.rmSync(profile, { recursive: true, force: true });
    }
  }
  const target = process.env.CHROME_BIN ? 'CHROME_BIN=' + process.env.CHROME_BIN : 'Chrome / Chromium';
  throw new Error(['未找到可用的浏览器（' + target + '）。', ...failures,
    '请安装 Chrome、Chromium 或 Chrome Headless Shell，或将 CHROME_BIN 设为浏览器可执行文件路径。'].join('\n'));
}

// --check 输出可跨工作目录复用的路径。执行用例时按文件名隔离浏览器数据，
// pathToFileURL 负责临时目录中空格等特殊字符的转义。
async function main() {
  const [browser, page, budget] = process.argv.slice(2);
  if (browser === '--check') return checkChrome();
  return dumpPage(browser, path.resolve(page + '-profile'), pathToFileURL(page).href, budget);
}

if (require.main === module) {
  main().then(result => process.stdout.write(result), error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}

module.exports = { candidates };
