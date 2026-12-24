import React from 'react';
import ReactDOM from 'react-dom';
import Editor from '@wibetter/json-editor';
import { waitForControl } from './consumer-wait';

const root = document.getElementById('root');
const requests = [];
const append = document.head.appendChild;
let failNext = true;

// 只在当前测试页面模拟第一次 JS 分块请求失败，重试仍由 AKFun 的真实运行时代码加载同一文件。
document.head.appendChild = function (node) {
  if (node.tagName === 'SCRIPT' && node.src) {
    requests.push(node.src);
    if (failNext) {
      failNext = false;
      setTimeout(() => node.dispatchEvent(new Event('error')), 0);
      return node;
    }
  }
  return append.call(this, node);
};

/** 从默认入口挂载含显隐联动的表单，先编辑普通字段，再触发控件加载和局部重试。 */
async function verify() {
  const properties = {
    title: { type: 'input', title: '标题' },
    enabled: { type: 'boolean', title: '启用颜色' },
    color: { type: 'color', title: '按需颜色', onShow: 'enabled' },
  };
  const writes = [];
  ReactDOM.render(
    React.createElement(Editor, {
      schemaData: {
        type: 'object',
        properties,
        propertyOrder: Object.keys(properties),
      },
      jsonData: { title: '保留已有数据', enabled: false, color: '#336699' },
      options: { cache: false },
      onChange: (data) => writes.push(data),
    }),
    root,
  );
  await new Promise((resolve) => setTimeout(resolve, 20));
  if (requests.length) throw Error('隐藏控件提前请求了异步模块');
  const toggle = root.querySelector('[role=switch]');
  toggle.click();
  const retry = await waitForControl('[role=alert] button', root);
  if (toggle.disabled || !writes[0]?.enabled)
    throw Error('分块失败影响其他字段');
  retry.click();
  await waitForControl('[aria-label="按需颜色"]', root);
  if (requests.filter((url) => url === requests[0]).length !== 2)
    throw Error('重试没有重新请求失败的模块');
  const count = requests.length;
  toggle.click();
  toggle.click();
  await waitForControl('[aria-label="按需颜色"]', root);
  if (
    requests.length !== count ||
    writes[writes.length - 1].title !== '保留已有数据'
  ) {
    throw Error('再次展示时重复请求或丢失了字段值');
  }
  document.body.dataset.verified = 'retry';
}
verify()
  .catch((error) => {
    document.body.dataset.failure = error.message;
  })
  .finally(() => {
    document.head.appendChild = append;
  });
