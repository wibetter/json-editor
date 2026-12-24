'use strict';

const { spawn } = require('node:child_process');
const { pathToFileURL } = require('node:url');
const path = require('node:path');
const { setTimeout: wait } = require('node:timers/promises');

// 资源下载和浏览器绘制使用真实时间。逐个页面验收，避免后台标签页节流影响焦点和弹层事件。
const checks = {
  cjs: 'commonjs',
  main: 'advanced-panel',
  lazy: 'lazy-controls',
  retry: 'retry',
  renderers: 'renderers',
  formula: 'formula-editor',
  visibility: 'visibility-formula',
  styles: 'style-controls',
  inputTable: 'input-table',
  events: 'event-action',
  theme: 'theme',
  color: 'color',
  compatibility: 'compatibility',
};

/**
 * 通过子进程专用管道与无头浏览器通信，不开放调试端口，也不使用开发者日常的浏览器数据。
 * 消费工程位于临时目录，测试结束后由 consumer.sh 统一回收浏览器配置和测试页面。
 */
const chrome = spawn(
  process.argv[2],
  [
    '--headless',
    '--disable-gpu',
    '--no-first-run',
    '--disable-background-networking',
    '--user-data-dir=' + path.resolve('browser-profile'),
    '--remote-debugging-pipe',
    'about:blank',
  ],
  { stdio: ['ignore', 'ignore', 'pipe', 'pipe', 'pipe'] },
);
// Chrome 会输出与用例无关的系统诊断。保留末尾日志供浏览器异常退出时排查。
let diagnostic = '';
chrome.stderr.on('data', (chunk) => {
  diagnostic = (diagnostic + chunk).slice(-800);
});
const requests = new Map();
let serial = 0;
let buffer = '';

// Chrome DevTools Protocol 的管道消息使用空字符分隔。一个数据块可能包含多条或半条消息。
chrome.stdio[4].setEncoding('utf8').on('data', (chunk) => {
  const messages = (buffer + chunk).split('\0');
  buffer = messages.pop();
  for (const message of messages) {
    const { id, result, error } = JSON.parse(message);
    requests.get(id)?.(error, result);
  }
});

/** 每条命令绑定超时和清理逻辑，浏览器异常退出时立即将原因返回到发布验证。 */
function send(method, params = {}, sessionId) {
  return new Promise((resolve, reject) => {
    const id = ++serial;
    const timeout = setTimeout(
      () => finish({ message: method + ' 超时' }),
      15000,
    );
    function finish(error, result) {
      clearTimeout(timeout);
      requests.delete(id);
      if (error) reject(new Error(error.message));
      else resolve(result);
    }
    requests.set(id, finish);
    chrome.stdio[3].write(
      JSON.stringify({ id, method, params, sessionId }) + '\0',
    );
  });
}
chrome.on('exit', (code) => {
  // macOS 的更新辅助进程可能继承标准错误输出句柄。浏览器已退出时主动释放管道，
  // 不等待无关后台进程关闭描述符，避免验证完成后 npm 还长时间驻留。
  chrome.stderr.destroy();
  chrome.stdio[3].destroy();
  chrome.stdio[4].destroy();
  for (const finish of requests.values())
    finish({ message: '浏览器提前退出 ' + code + ' ' + diagnostic });
});

/** 打开独立页面，直接等待测试用例提供的通过或失败标记。只有精确匹配预期结果才算通过。 */
async function verify(entry, expected) {
  const url = pathToFileURL(path.resolve('dist', entry + '.html')).href;
  const { targetId } = await send('Target.createTarget', {
    url: 'about:blank',
  });
  try {
    const { sessionId } = await send('Target.attachToTarget', {
      targetId,
      flatten: true,
    });
    await send('Page.navigate', { url }, sessionId);
    const deadline = Date.now() + 30000;
    while (Date.now() < deadline) {
      await wait(100);
      const { result } = await send(
        'Runtime.evaluate',
        {
          expression: 'document.body && ({...document.body.dataset})',
          returnByValue: true,
        },
        sessionId,
      );
      const { verified, failure, failed, error } = result.value || {};
      if (failure || failed || error)
        throw Error(entry + ' ' + (failure || failed || error));
      if (verified === expected) {
        console.log('消费端验证通过', entry, verified);
        return;
      }
    }
    throw Error(entry + ' 未返回通过标记 ' + expected);
  } finally {
    await send('Target.closeTarget', { targetId });
  }
}

// 即使断言失败也要关闭本次启动的浏览器，防止清理临时配置时仍有文件写入。
(async () => {
  try {
    for (const [entry, expected] of Object.entries(checks))
      await verify(entry, expected);
  } finally {
    await send('Browser.close');
  }
})().catch((error) => {
  console.error(error);
  chrome.kill();
  process.exitCode = 1;
});
