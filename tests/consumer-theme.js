import React from 'react';
import ReactDOM from 'react-dom';
import Editor, {
  setBrandColor,
  setPrimaryButtonColor,
} from '@wibetter/json-editor';
import css from '@wibetter/json-editor/lib/index.css';

// 这个测试的 webpack 配置以源码字符串加载 CSS。
document.head.appendChild(document.createElement('style')).textContent =
  css + '\n* { transition: none !important; }';
const root = document.querySelector('#root');
const wait = () => new Promise((resolve) => setTimeout(resolve, 350));
function expect(actual, expected) {
  if (actual !== expected) throw Error(JSON.stringify({ actual, expected }));
}
function token(el, name) {
  return getComputedStyle(el).getPropertyValue(name).trim().toLowerCase();
}
const schemaData = {
  type: 'object',
  properties: {
    enabled: { type: 'boolean' },
    formula: { type: 'input-formula' },
  },
  propertyOrder: ['enabled', 'formula'],
};
const jsonData = { enabled: true, formula: '' };
function mount(theme) {
  const editor = (key, theme) =>
    React.createElement(Editor, {
      key,
      editorKey: key,
      schemaData,
      jsonData,
      options: { theme, cache: false },
    });
  ReactDOM.render([editor('global'), editor('local', theme)], root);
  return root.querySelectorAll('.json-editor-container');
}

async function check() {
  const [global, local] = mount('#639');
  const brand = '--brand-color';
  const button = '--color-button-primary';
  expect(token(global, brand), '#1890ff');
  expect(token(local, brand), '#663399');
  expect(token(local, button), '#663399');
  setBrandColor('rgb(11, 99, 66)');
  expect(token(global, button), '#0b6342');
  expect(token(global, '--color-text-brand-rgb'), '11, 99, 66');
  expect(token(local, brand), '#663399');
  setPrimaryButtonColor('#742222');
  setBrandColor('#222222');
  setBrandColor('not a color');
  setPrimaryButtonColor('#xx');
  expect(token(global, button), '#742222');
  expect(token(global, brand), '#222222');
  expect(token(local, button), '#663399');
  setPrimaryButtonColor(null);
  expect(token(global, button), '#222222');
  mount({ brandColor: '#097443', primaryButtonColor: '#ffcc44' });
  expect(token(local, '--color-bg-brand'), '#097443');
  expect(token(local, '--color-button-filled-primary'), '#ffcc44');
  await wait();
  expect(
    getComputedStyle(local.querySelector('.rc-switch-checked')).backgroundColor,
    'rgb(9, 116, 67)',
  );
  local.querySelector('.je-formula-open').click();
  await wait();
  const confirm = document.querySelector('.je-formula-modal .ant-btn-primary');
  expect(token(confirm, brand), '#097443');
  expect(getComputedStyle(confirm).backgroundColor, 'rgb(255, 204, 68)');
  expect(getComputedStyle(confirm).color, 'rgb(51, 51, 51)');
  mount('#663399');
  await wait();
  expect(token(confirm, button), '#663399');
  expect(getComputedStyle(confirm).backgroundColor, 'rgb(102, 51, 153)');
  ReactDOM.unmountComponentAtNode(root);
  expect(document.querySelector('.je-theme-brand'), null);
  expect(document.querySelectorAll('#json-editor-brand-vars').length, 1);
  document.body.dataset.verified = 'theme';
}
check().catch((error) => {
  document.body.dataset.error = error.stack;
});
