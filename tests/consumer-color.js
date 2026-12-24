import { waitForControl } from './consumer-wait';
import React from 'react';
import ReactDOM from 'react-dom';
import Editor, { setBrandColor } from '@wibetter/json-editor';

document.head.appendChild(document.createElement('style')).textContent =
  '\n* {transition:none !important; animation:none !important;}';
const root = document.querySelector('#root');

/**
 * 在打开或关闭取色面板后让出执行时间，供弹层挂载、取色器加载和样式更新。
 * @returns 100 毫秒后完成的 Promise，供后续 DOM 断言等待。
 */
const wait = () => new Promise((resolve) => setTimeout(resolve, 100));

/**
 * 查找测试步骤依赖的首个节点，未找到时在当前步骤报告选择器。
 * @param selector 目标元素的 CSS 选择器。
 * @param parent 查询起点，默认从整个文档查找，以覆盖挂载在 body 下的弹层。
 * @returns 首个匹配元素。缺少必需元素时抛出错误。
 */
const find = (selector, parent = document) => {
  const el = parent.querySelector(selector);
  if (!el) throw Error('找不到 ' + selector);
  return el;
};
/**
 * 通过完整的 aria-label 定位按钮或输入框，同时检查无障碍名称能否用于区分控件。
 * @param name 测试用例预期的完整名称，例如「品牌色 · 主色」。
 * @returns 对应控件，找不到时由 find 抛出错误。
 */
const named = (name) => find('[aria-label="' + name + '"]');

/**
 * 按可见文字查找取色面板内的操作按钮，避免匹配编辑器其他区域的同名按钮。
 * @param text 按钮的完整文本，例如「编辑」或「完成」。
 * @returns 第一个文字相同的按钮，未匹配时返回 undefined。
 */
const button = (text) =>
  [...document.querySelectorAll('.je-color-panel button')].find(
    (b) => b.textContent === text,
  );

/**
 * 模拟用户聚焦输入框、修改内容并移出焦点。
 * 通过原生 value setter 写入后派发冒泡事件，让 React 能识别本次输入，
 * 最后的 blur 也会触发手写 CSS 颜色的校验和提交。
 * @param el 目标 input 元素。
 * @param value 要替换输入框当前内容的字符串。
 */
function input(el, value) {
  el.focus();
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(
    el,
    value,
  );
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.blur();
}

/**
 * 严格比较标量或 DOM 查询结果，失败时将实际值与预期值一并写入错误信息。
 * @param actual 当前步骤读取的字段值、属性或计算样式。
 * @param expected 本次交互应产生的值，类型也必须一致。
 */
function expect(actual, expected) {
  if (actual !== expected) throw Error(JSON.stringify({ actual, expected }));
}

/**
 * 使用打包后的编辑器验证颜色字段从展示、选色到再次打开面板的完整流程。
 * 同时检查主题切换只改变预览、变量引用按原值保存、只读字段始终不变，
 * 以及移除常用颜色不会覆盖表单中的当前值。
 *
 * @returns {Promise<void>} 写入 data-verified="color" 后完成，任一步失败时传递原始错误。
 */
async function check() {
  const properties = {
    color: {
      type: 'color',
      title: '标题颜色',
      default: 'var(--brand-color-tint)',
    },
    locked: { type: 'color', title: '只读颜色', readOnly: true },
  };
  const writes = [];
  ReactDOM.render(
    React.createElement(Editor, {
      schemaData: {
        type: 'object',
        properties,
        propertyOrder: Object.keys(properties),
      },
      jsonData: { locked: '#480a0a' },
      onChange: (data) => writes.push(data),
    }),
    root,
  );
  const trigger = await waitForControl('[aria-label="标题颜色"]');
  // 独立颜色字段的色块、原值和下拉箭头共享一个可聚焦的入口。
  const displayed = () => find('.je-color-value', trigger).textContent;
  expect(displayed(), 'var(--brand-color-tint)');
  expect(trigger.offsetWidth > 32, true);
  expect(trigger.getAttribute('aria-expanded'), 'false');
  /**
   * 从最近一次编辑器 onChange 的完整数据中读取颜色，用来区分真实写入和视觉更新。
   * @returns 最近一次写入的 color 值。仅在首次选色触发回调后调用。
   */
  const latest = () => writes[writes.length - 1].color;
  expect(named('只读颜色').disabled, true);
  find('.anticon-down', trigger).click();
  await wait();
  expect(trigger.getAttribute('aria-expanded'), 'true');
  const brand = named('品牌色 · 主色');
  expect(writes.length, 0);
  expect(named('品牌色 · 背景').getAttribute('aria-pressed'), 'true');
  expect(getComputedStyle(brand).backgroundColor, 'rgb(24, 144, 255)');
  brand.click();
  expect(latest(), 'var(--brand-color)');
  expect(displayed(), latest());
  expect(brand.getAttribute('aria-pressed'), 'true');
  setBrandColor('#663399');
  await wait();
  expect(
    getComputedStyle(find('span', trigger)).backgroundColor,
    'rgb(102, 51, 153)',
  );
  expect(writes.length, 1);
  named('搜索颜色').click();
  const search = named('搜索色值或名称');
  input(search, '#663399');
  expect(find('.je-color-options button').title.includes('#663399'), true);
  input(search, '找不到的色值');
  find('.je-color-panel [role=status]');
  input(search, '文字');
  named('文字 · 正文').click();
  expect(latest(), 'var(--color-text-primary)');
  named('透明').click();
  expect(latest(), 'transparent');
  expect(displayed(), 'transparent');
  named('清除颜色').click();
  expect(latest(), 'initial');
  expect(displayed(), '请选择颜色');
  button('自定义颜色').click();
  await wait();
  const hex = find('.sketch-picker input');
  input(hex, 'aa33ff');
  await wait();
  expect(latest(), 'rgba(170,51,255,1)');
  input(named('CSS 颜色值'), 'rgba(44,33,22,0.5)');
  expect(latest(), 'rgba(44,33,22,0.5)');
  button('编辑').click();
  named('移除transparent').click();
  expect(latest(), 'rgba(44,33,22,0.5)');
  button('完成').click();
  find('.je-color-value', trigger).click();
  await wait();
  expect(trigger.getAttribute('aria-expanded'), 'false');
  trigger.click();
  await wait();
  expect(document.querySelector('[aria-label="使用transparent"]'), null);
  named('使用var(--brand-color)').click();
  expect(latest(), 'var(--brand-color)');
  expect(writes[writes.length - 1].locked, '#480a0a');
  document.body.dataset.verified = 'color';
}
// 将失败堆栈保留在无头浏览器导出的 DOM 中，便于定位未写入成功标记的步骤。
check().catch((error) => {
  document.body.dataset.error = error.stack;
});
