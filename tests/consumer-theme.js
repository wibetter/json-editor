import React from 'react';
import ReactDOM from 'react-dom';
import Editor, {
  setBrandColor,
  setPrimaryButtonColor,
} from '@wibetter/json-editor';
import SchemaEditor, {
  setBrandColor as setSchemaBrandColor,
} from '@wibetter/json-schema-editor';
import schemaCss from '@wibetter/json-schema-editor/lib/index.css';
import css from '@wibetter/json-editor/lib/index.css';

// 这个测试的 webpack 配置以源码字符串加载 CSS。
document.head.appendChild(document.createElement('style')).textContent =
  schemaCss + css + '\n* { transition: none !important; }';
const root = document.querySelector('#root');

/**
 * 等待主题更新、弹层挂载及其内部控件完成一次异步渲染，再读取样式。
 * @returns 350 毫秒后完成的 Promise。
 */
const wait = () => new Promise((resolve) => setTimeout(resolve, 350));

/**
 * 严格比较浏览器读取的结果，差异会随错误堆栈一同保留在测试页面中。
 * @param actual 实际的样式值、节点或元素数量。
 * @param expected 当前主题和生命周期阶段对应的预期结果。
 */
function expect(actual, expected) {
  if (actual !== expected) throw Error(JSON.stringify({ actual, expected }));
}

/**
 * 读取元素最终生效的 CSS 自定义属性，兼顾局部覆盖和从祖先继承的主题值。
 * @param el 需要验证的编辑器根节点或弹层内的控件。
 * @param name 含前导双连字符的属性名。
 * @returns 去除首尾空白并转为小写的值，忽略 Hex 大小写差异。
 */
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

/**
 * 并排渲染使用全局主题和局部主题的两个编辑器，重复调用时更新已有实例。
 * 保持 React key 不变，便于验证已打开的公式弹窗能否在换色后继续同步。
 *
 * @param theme 仅传给第二个实例的品牌色字符串或含按钮色的主题对象。
 * @returns 按全局、局部顺序排列的编辑器容器节点列表。
 */
function mount(theme) {
  /**
   * 使用相同的 Schema 和数据构造单个测试实例，关闭缓存以隔离其他测试。
   * @param key 同时作为 React 节点标识和编辑器实例标识。
   * @param theme 可选局部主题，省略时跟随全局设置。
   * @returns 等待 ReactDOM.render 挂载或更新的编辑器元素。
   */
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

/**
 * 验证全局换色、局部覆盖、主按钮独立配色以及恢复跟随的行为。
 * 除变量值外还检查开关和弹窗按钮的实际渲染颜色，最后卸载实例，
 * 确认局部挂载点已清理且全局样式标签未被重复创建。
 *
 * @returns {Promise<void>} 写入 data-verified="theme" 后完成，任一步失败时传递原始错误。
 */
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
  await checkTabs();
  await checkSchemaTheme();
  await checkDarkMode();
  document.body.dataset.verified = 'theme';
}
// 无头浏览器运行时将堆栈写入页面，便于从导出的 DOM 定位失败断言。
check().catch((error) => {
  document.body.dataset.error = error.stack;
});

/** 四个方向共用一个 Tabs。换样式或位置后保留已选分组。 */
async function checkTabs() {
  const propertyOrder = ['数据', '属性', '外观', '事件'];
  const groups = {
    type: 'object',
    properties: Object.fromEntries(
      propertyOrder.map((title) => [
        title,
        {
          type: 'object',
          title,
          properties: { name: { type: 'input' } },
          propertyOrder: ['name'],
        },
      ]),
    ),
    propertyOrder,
  };
  function render(tabType, tabPosition) {
    ReactDOM.render(
      React.createElement(Editor, {
        schemaData: groups,
        options: {
          theme: '#639',
          viewStyle: 'tabs',
          tabType,
          tabPosition,
          cache: false,
        },
      }),
      root,
    );
    return root.querySelector('.tabs-schema-box');
  }
  const tabs = render();
  expect(tabs.classList.contains('je-floating-tabs'), false);
  render('card', 'top');
  expect(tabs.classList.contains('ant-tabs-card'), true);
  tabs.querySelectorAll('[role=tab]')[2].click();
  for (const pos of ['top', 'bottom', 'left', 'right']) {
    render('floating', pos);
    await wait();
    expect(tabs.classList.contains('ant-tabs-' + pos), true);
    const selected = tabs.querySelector('[aria-selected=true]');
    expect(selected.textContent, '外观');
    expect(getComputedStyle(selected).color, 'rgb(102, 51, 153)');
    expect(
      getComputedStyle(selected.parentNode).backgroundColor,
      'rgb(255, 255, 255)',
    );
    const [first, second] = tabs.querySelectorAll('.ant-tabs-tab');
    const vertical = pos === 'left' || pos === 'right';
    expect(first.offsetTop < second.offsetTop, vertical);
    expect(first.offsetLeft < second.offsetLeft, !vertical);
    if (!vertical)
      expect(Math.abs(first.offsetWidth * 4 - tabs.clientWidth) <= 10, true);
  }
  render('line', 'top');
  expect(tabs.classList.contains('je-floating-tabs'), false);
  ReactDOM.unmountComponentAtNode(root);
}

/** 两个设计器分别跟随全局和局部主题，高级设置和嵌套表单同步换色。 */
async function checkSchemaTheme() {
  const data = {
    type: 'object',
    properties: { label: { type: 'input', title: '标题' } },
    propertyOrder: ['label'],
  };
  const render = (props) =>
    ReactDOM.render(
      [
        React.createElement(SchemaEditor, { key: 'global', data }),
        React.createElement(SchemaEditor, { key: 'local', data, ...props }),
      ],
      root,
    );
  render({ theme: { brandColor: '#639', primaryButtonColor: '#ffcc44' } });
  const [global, local] = root.querySelectorAll('.json-schema-container');
  const settings = local.querySelector('[aria-label="高级设置 label"]');
  expect(getComputedStyle(settings).color, 'rgb(102, 51, 153)');
  settings.click();
  await wait();
  const modal = document.querySelector('.ant-modal');
  const inner = modal.querySelector('.json-editor-container');
  const confirm = modal.querySelector('.ant-btn-primary');
  expect(token(inner, '--brand-color'), '#663399');
  expect(getComputedStyle(confirm).backgroundColor, 'rgb(255, 204, 68)');
  render({ options: { theme: '#08754a' } });
  setSchemaBrandColor('#123456');
  await wait();
  expect(token(global, '--brand-color'), '#123456');
  expect(token(local, '--brand-color'), '#08754a');
  expect(inner.isConnected, true);
  expect(token(inner, '--brand-color'), '#08754a');
  expect(getComputedStyle(confirm).backgroundColor, 'rgb(8, 117, 74)');
  confirm.click();
  await wait();
  render({ theme: 'unknown' });
  expect(token(local, '--brand-color'), '#123456');
  ReactDOM.unmountComponentAtNode(root);
  expect(document.querySelector('.je-theme-brand'), null);
}

/** 明暗实例并排时只改变编辑器和自己的弹层，不替换表单、源码或宿主数据。 */
async function checkDarkMode() {
  const data = {
    type: 'object',
    properties: {
      label: { type: 'input', title: '标题' },
      color: { type: 'color', title: '颜色' },
    },
    propertyOrder: ['label', 'color'],
  };
  const values = { label: '保持原值', color: 'var(--brand-color)' };
  let changes = 0;
  const onChange = () => changes++;
  function render(darkMode, jsonView = false) {
    const options = { darkMode, theme: '#639', jsonView, cache: false };
    ReactDOM.render(
      [
        React.createElement(Editor, {
          key: 'json',
          options,
          onChange,
          schemaData: data,
          jsonData: values,
        }),
        React.createElement(SchemaEditor, {
          key: 'schema',
          data,
          onChange,
          darkMode,
          jsonView,
          theme: '#08754a',
        }),
        React.createElement(Editor, {
          key: 'light',
          schemaData: data,
          jsonData: values,
        }),
      ],
      root,
    );
  }
  render(false);
  const [json, schema, light] = root.children;
  const input = json.querySelector('input');
  const title = schema.querySelector('.title-input-item input');
  const lightBackground = getComputedStyle(
    light.querySelector('.ant-input-outlined'),
  ).backgroundColor;
  schema.querySelector('[aria-label="高级设置 label"]').click();
  await wait();
  const modal = document.querySelector('.ant-modal');
  const inner = modal.querySelector('.json-editor-container');
  render(true);
  await wait();
  expect(document.documentElement.classList.contains('je-theme-dark'), false);
  expect(
    getComputedStyle(light.querySelector('.ant-input-outlined'))
      .backgroundColor,
    lightBackground,
  );
  expect(input.isConnected && title.isConnected && inner.isConnected, true);
  for (const node of [json, schema, inner]) {
    expect(getComputedStyle(node).colorScheme, 'dark');
    expect(getComputedStyle(node).backgroundColor, 'rgb(27, 29, 34)');
  }
  expect(
    getComputedStyle(input.closest('.ant-input-outlined')).backgroundColor,
    'rgb(27, 29, 34)',
  );
  expect(
    getComputedStyle(modal.querySelector('.ant-modal-content')).backgroundColor,
    'rgb(37, 40, 48)',
  );
  expect(token(inner, '--brand-color'), '#08754a');
  expect(token(json, '--brand-color'), '#663399');
  modal.querySelector('.ant-btn-primary').click();
  await wait();
  json.querySelector('.je-color-trigger').click();
  await wait();
  const panel = document.querySelector('.je-color-panel');
  expect(getComputedStyle(panel).backgroundColor, 'rgb(27, 29, 34)');
  expect(token(panel, '--color-bg-white'), '#fff');
  render(false);
  await wait();
  expect(
    getComputedStyle(input.closest('.ant-input-outlined')).backgroundColor,
    lightBackground,
  );
  expect(json.classList.contains('je-theme-dark'), false);
  expect(document.querySelector('.je-theme-dark'), null);
  render(true, true);
  await wait();
  const editors = root.querySelectorAll('.ace_editor');
  expect(editors.length, 2);
  for (const ace of editors)
    expect(ace.classList.contains('ace-monokai'), true);
  render(false, true);
  await wait();
  for (const ace of editors) {
    expect(ace.isConnected, true);
    expect(ace.classList.contains('ace-solarized-light'), true);
  }
  expect(changes, 0);
  ReactDOM.unmountComponentAtNode(root);
  expect(document.querySelector('.je-theme-dark'), null);
}
