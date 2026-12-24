/** 等待异步控件真实挂载，避免把固定延时当作完成信号。超时保留目标选择器以便区分分块错误和 UI 回归。 */
export function waitForControl(selector, scope = document) {
  return new Promise((resolve, reject) => {
    const observer = new MutationObserver(check);
    const timeout = setTimeout(() => {
      observer.disconnect();
      reject(new Error('控件没有按时挂载 ' + selector));
    }, 8000);
    function check() {
      const el = scope.querySelector(selector);
      if (!el) return;
      observer.disconnect();
      clearTimeout(timeout);
      resolve(el);
    }
    observer.observe(scope, { childList: true, subtree: true });
    check();
  });
}
