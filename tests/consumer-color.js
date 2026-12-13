import React from 'react';
import ReactDOM from 'react-dom';
import Editor, { setBrandColor } from '@wibetter/json-editor';
import css from '@wibetter/json-editor/lib/index.css';

document.head.appendChild(document.createElement('style')).textContent =
  css + '\n* {transition:none !important; animation:none !important;}';
const root = document.querySelector('#root');
const wait = () => new Promise((resolve) => setTimeout(resolve, 100));
const find = (selector, parent = document) => {
  const el = parent.querySelector(selector);
  if (!el) throw Error('找不到 ' + selector);
  return el;
};
const named = (name) => find('[aria-label="' + name + '"]');
const button = (text) =>
  [...document.querySelectorAll('.je-color-panel button')].find(
    (b) => b.textContent === text,
  );
function input(el, value) {
  el.focus();
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(
    el,
    value,
  );
  el.dispatchEvent(new Event('input', { bubbles: true }));
  el.blur();
}
function expect(actual, expected) {
  if (actual !== expected) throw Error(JSON.stringify({ actual, expected }));
}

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
  const trigger = named('标题颜色');
  const latest = () => writes[writes.length - 1].color;
  expect(named('只读颜色').disabled, true);
  trigger.click();
  await wait();
  const brand = named('品牌色 · 主色');
  expect(writes.length, 0);
  expect(named('品牌色 · 背景').getAttribute('aria-pressed'), 'true');
  expect(getComputedStyle(brand).backgroundColor, 'rgb(24, 144, 255)');
  brand.click();
  expect(latest(), 'var(--brand-color)');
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
  named('清除颜色').click();
  expect(latest(), 'initial');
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
  trigger.click();
  await wait();
  trigger.click();
  await wait();
  expect(document.querySelector('[aria-label="使用transparent"]'), null);
  named('使用var(--brand-color)').click();
  expect(latest(), 'var(--brand-color)');
  expect(writes[writes.length - 1].locked, '#480a0a');
  document.body.dataset.verified = 'color';
}
check().catch((error) => {
  document.body.dataset.error = error.stack;
});
