import React from 'react';
import editorStyles from '@wibetter/json-editor/lib/index.css';
const sheet = document.createElement('style');
sheet.textContent = editorStyles;
document.head.appendChild(sheet);
import ReactDOM from 'react-dom';
import Editor, { clearEditorCache } from '@wibetter/json-editor';
import BasicEditor, {
  clearEditorCache as clearBasicCache,
} from '@wibetter/json-editor/esm/basic.mjs';
import SchemaEditor from '@wibetter/json-schema-editor';
import BasicSchemaEditor from '@wibetter/json-schema-editor/esm/basic.mjs';
import * as utils from '@wibetter/json-utils';

const container = document.getElementById('root');
const root = USE_CREATE_ROOT
  ? require('react-dom/client').createRoot(container)
  : null;
function render(element) {
  if (root) {
    ReactDOM.flushSync(() =>
      root.render(React.createElement(React.StrictMode, null, element)),
    );
  } else {
    ReactDOM.render(element, container);
  }
}
const wait = () => new Promise((resolve) => setTimeout(resolve, 100));
function verify(condition, message) {
  if (!condition) throw Error(message);
}

async function checkCache(EditorComponent, clear) {
  const keys = ['cache:报表', 'cache:报表-2'];
  const schemaData = {
    type: 'object',
    properties: {
      enabled: { type: 'boolean' },
      rows: { type: 'array', title: '数据行', items: { type: 'input' } },
    },
    propertyOrder: ['enabled', 'rows'],
  };
  const mount = () =>
    render(
      keys.map((editorKey) =>
        React.createElement(EditorComponent, {
          key: editorKey,
          editorKey,
          schemaData,
          jsonData: { enabled: true, rows: ['a'] },
        }),
      ),
    );
  const switches = () => container.querySelectorAll('[role=switch]');
  const panels = () =>
    container.querySelectorAll('button.je-collapse[aria-label$="数据行"]');
  mount();
  verify(switches().length === 2 && panels().length === 2, '缺少缓存测试控件');
  for (const control of [...switches(), ...panels()]) control.click();
  clear(keys[0]);
  render(null);
  verify(sessionStorage.getItem(keys[0]) === null, '卸载时写回了已清除的缓存');
  verify(sessionStorage.getItem(keys[1]), '缺少按 editorKey 保存的记录');
  mount();
  await wait();
  for (const [index, expected] of ['true', 'false'].entries()) {
    verify(
      switches()[index].getAttribute('aria-checked') === expected,
      keys[index] + ' 未恢复开关值',
    );
    verify(
      panels()[index].getAttribute('aria-expanded') === expected,
      keys[index] + ' 未恢复折叠状态',
    );
  }
  render(null);
  keys.forEach(clear);
}

async function check(EditorComponent, Designer) {
  const name = { type: 'input', title: '名称' };
  const makeDocument = (key) => ({
    type: 'object',
    properties: { [key]: name },
    propertyOrder: [key],
  });
  const source = { jsonView: true, jsonViewReadOnly: false, cache: false };
  const changes = [];
  const onChange = (value) => changes.push(value);
  const draft = async (data) => {
    for (let n = 0; n < 15 && !container.querySelector('.ace_editor'); n++)
      await wait();
    container
      .querySelector('.ace_editor')
      .env.editor.setValue(JSON.stringify(data), 1);
  };
  render(React.createElement(Designer, { data: makeDocument('a'), ...source }));
  await draft(makeDocument('draftA'));
  render(React.createElement(Designer, { data: makeDocument('b'), onChange }));
  verify(
    container.querySelector('.title-input-item input') && !changes.length,
    '设计器草稿串写',
  );
  const schema = makeDocument('name');
  render(
    React.createElement(EditorComponent, {
      schemaData: schema,
      jsonData: { name: 'A' },
      options: source,
    }),
  );
  await draft({ name: 'draftA' });
  render(
    React.createElement(EditorComponent, {
      schemaData: schema,
      jsonData: { name: 'B' },
      options: { cache: false },
      onChange,
    }),
  );
  await wait();
  await wait();
  await wait();
  verify(
    !changes.length && container.querySelector('input')?.value === 'B',
    '表单草稿串写',
  );
  render(null);

  const pair = {
    type: 'object',
    properties: { name, show: { type: 'boolean' } },
    propertyOrder: ['name', 'show'],
  };
  for (const [name, show] of [
    ['Anna', true],
    ['Bill', false],
  ]) {
    render(
      React.createElement(EditorComponent, {
        schemaData: pair,
        jsonData: { name, show },
        options: { cache: false },
        onChange,
      }),
    );
  }
  // React 18 严格模式下，MobX 的字段观察者可能在下一轮渲染才应用外部值。
  await wait();
  const input = container.querySelector('input');
  input.focus();
  input.blur();
  verify(
    input.value === 'Bill' &&
      container.querySelector('[role=switch]').getAttribute('aria-checked') ===
        'false' &&
      !changes.length,
    '外部刷新与失焦',
  );
  input.focus();
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(
    input,
    'Charlie',
  );
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(
    new KeyboardEvent('keydown', { key: 'Enter', keyCode: 13, bubbles: true }),
  );
  input.blur();
  verify(
    changes.length === 1 && changes[0].name === 'Charlie',
    '回车与失焦重复提交',
  );
  render(null);

  const select = {
    type: 'select',
    title: '字段',
    options: [{ value: 'x', label: '很长的选项'.repeat(20) }],
  };
  const fields = {
    one: select,
    many: { ...select, multiple: true },
    day: { type: 'date', title: '日期' },
    clock: { type: 'time', title: '时间' },
    at: { type: 'date-time', title: '日期时间' },
    range: { type: 'date-range' },
    time: { type: 'date-range', timeType: 'time' },
    stamp: { type: 'date-range', timeType: 'date-time' },
  };
  for (const wideScreen of [false, true]) {
    render(
      React.createElement(EditorComponent, {
        options: { wideScreen, cache: false },
        schemaData: {
          type: 'object',
          properties: fields,
          propertyOrder: Object.keys(fields),
        },
        jsonData: {
          one: 'x',
          many: ['x'],
          day: '2024-02-29',
          clock: '09:15:00',
          at: '2026-07-03 13:25',
        },
      }),
    );
    for (const width of [640, 320]) {
      container.style.width = width + 'px';
      const controls = container.querySelectorAll(
        '.je-fluid-field .ant-select, .je-fluid-field .ant-picker',
      );
      verify(controls.length === Object.keys(fields).length, '缺少弹性控件');
      const range = container.querySelector('.ant-picker-range');
      const radius = getComputedStyle(range).borderRadius;
      for (const control of controls) {
        const column = control.closest('.content-item');
        if (control.matches('.ant-picker')) {
          verify(
            getComputedStyle(control).borderRadius === radius,
            '日期或时间控件的圆角与日期范围不一致',
          );
        }
        verify(
          control.offsetWidth >= 120 &&
            container.scrollWidth <= width + 1 &&
            Math.abs(control.offsetWidth - column.clientWidth) <= 1 &&
            column.scrollWidth <= column.clientWidth + 1,
          '控件宽度 ' + control.offsetWidth + '/' + column.clientWidth,
        );
      }
    }
    render(null);
  }
  container.style.width = '';

  for (const suffix of ['a', 'b']) {
    const url =
      'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7#' +
      suffix;
    render(
      React.createElement(EditorComponent, {
        schemaData: { type: 'input-image' },
        jsonData: url,
        options: { cache: false },
      }),
    );
    await wait();
    verify(
      container
        .querySelector('.ant-upload-list-item img')
        ?.getAttribute('src') === url,
      '图片地址替换',
    );
  }
  render(null);
  render(
    React.createElement(EditorComponent, {
      schemaData: pair,
      jsonData: { name: 'a' },
      jsonView: true,
      jsonViewReadOnly: false,
    }),
  );
  await wait();
  verify(
    container.querySelector('.ace_editor')?.env.editor.getReadOnly() === false,
    '顶层源码开关',
  );
  render(
    React.createElement(EditorComponent, {
      schemaData: pair,
      jsonData: { name: 'a' },
      jsonView: true,
      wideScreen: true,
      options: { jsonView: false, wideScreen: false },
    }),
  );
  verify(
    container.querySelector('.mobile-screen-element-warp') &&
      !container.querySelector('.ace_editor'),
    '显式 false 优先',
  );
  render(null);

  // 对象与数组的可选按钮数量不同，长标题也不能把折叠箭头挤到中间或下一行。
  for (const { wideScreen, readOnly, showCodeViewBtn } of [
    { wideScreen: false, readOnly: false, showCodeViewBtn: true },
    { wideScreen: false, readOnly: true, showCodeViewBtn: true },
    { wideScreen: true, readOnly: false, showCodeViewBtn: false },
    { wideScreen: true, readOnly: true, showCodeViewBtn: false },
  ]) {
    const common = {
      boxTitle: '配置标题'.repeat(20),
      readOnly,
      showCodeViewBtn,
    };
    const panels = {
      filters: { ...pair, ...common, title: '筛选' },
      rows: { type: 'array', items: name, ...common, title: '数据行' },
    };
    container.style.width = wideScreen ? '640px' : '320px';
    render(
      React.createElement(EditorComponent, {
        schemaData: {
          type: 'object',
          properties: panels,
          propertyOrder: Object.keys(panels),
        },
        jsonData: { filters: { name: 'a', show: true }, rows: [] },
        options: { cache: false, wideScreen },
      }),
    );
    for (const { title } of Object.values(panels)) {
      const toggle = container.querySelector(
        `button[aria-label="折叠${title}"]`,
      );
      verify(toggle, `缺少${title}折叠按钮`);
      const header = toggle.parentElement;
      const arrow = toggle
        .querySelector('.close-operate-btn')
        .getBoundingClientRect();
      const bounds = header.getBoundingClientRect();
      verify(
        arrow.width > 0 &&
          bounds.right - arrow.right >= 0 &&
          bounds.right - arrow.right <= 16 &&
          bounds.right <= container.getBoundingClientRect().right + 1 &&
          bounds.height <= 42 &&
          header.scrollWidth <= header.clientWidth + 1,
        `${title}折叠箭头未在标题栏最右侧`,
      );
    }
    render(null);
  }
  container.style.width = '';

  render(
    React.createElement(EditorComponent, {
      schemaData: { type: 'array', items: name },
      jsonData: ['a', 'b'],
      options: { cache: false },
    }),
  );
  const fold = container.querySelector('button.je-collapse');
  const codeButton = container.querySelector('button.display-source-btn');
  for (const button of [
    fold,
    codeButton,
    container.querySelector('button.array-title-text'),
  ]) {
    button.focus();
    verify(
      button.getAttribute('aria-label') && document.activeElement === button,
      '按钮缺少名称或无法聚焦',
    );
  }
  const copy = container.querySelector('button[aria-label="复制第1行"]');
  copy.focus();
  verify(document.activeElement === copy, '键盘无法从行标题进入数组操作');
  fold.click();
  await wait();
  verify(fold.getAttribute('aria-expanded') === 'false', '折叠状态');
  fold.click();
  await wait();
  codeButton.click();
  await wait();
  verify(
    codeButton.getAttribute('aria-pressed') === 'true' &&
      container.querySelector('.ace_editor'),
    '源码按钮',
  );
  codeButton.click();
  await wait();
  render(null);

  const initial = {
    url: '/demo',
    method: 'post',
    dataType: 'form',
    cache: 1000,
    headers: { Accept: 'json' },
    data: { limit: 20 },
  };
  const api = {
    type: 'object',
    properties: { request: { type: 'api' } },
    propertyOrder: ['request'],
  };
  changes.length = 0;
  render(
    React.createElement(EditorComponent, {
      schemaData: api,
      jsonData: { request: initial },
      options: { cache: false },
      onChange,
    }),
  );
  container.querySelector('.anticon-setting').click();
  await wait();
  document.querySelector('.ant-modal .ant-btn-primary').click();
  await wait();
  verify(
    changes.length === 1 &&
      changes[0].request.headers.Accept === 'json' &&
      changes[0].request.data.limit === 20 &&
      changes[0].request.cache === 1000,
    'API 确认丢失参数',
  );
  render(null);

  changes.length = 0;
  const listSchema = { type: 'array', items: { ...name, default: 'new' } };
  render(
    React.createElement(EditorComponent, {
      schemaData: listSchema,
      jsonData: [],
      options: { cache: false },
      onChange,
    }),
  );
  container.querySelector('button.array-add-child-btn').click();
  await wait();
  container.querySelector('button[aria-label="复制第1行"]').click();
  await wait();
  verify(JSON.stringify(changes) === '[["new"],["new","new"]]', '新增和复制');
  render(null);

  const properties = {
    day: { type: 'date' },
    at: { type: 'date-time' },
    clock: { type: 'time' },
    range: { type: 'date-range' },
    body: { type: 'text-editor', title: '报表说明' },
  };
  const schemaData = {
    type: 'object',
    properties,
    propertyOrder: Object.keys(properties),
  };
  const options = { wideScreen: true, cache: false };
  const values = {
    day: '2024-02-29',
    at: '2026-07-03 13:25',
    clock: '09:15',
    range: { rangeStart: '2025-04-01', rangeEnd: '2025-04-02' },
    body: '<p>测试正文</p>',
  };
  let saved;
  const mount = (jsonData) =>
    render(
      React.createElement(EditorComponent, {
        schemaData,
        jsonData,
        options,
        onChange: (data) => {
          saved = data;
        },
      }),
    );
  const dates = () =>
    [...container.querySelectorAll('.ant-picker input')]
      .map((input) => input.value)
      .join('|');
  mount(values);
  for (let i = 0; i < 10 && !container.querySelector('.bf-container'); i++)
    await wait();
  await wait();
  verify(
    dates() === '2024-02-29|2026-07-03 13:25|09:15:00|2025-04-01|2025-04-02',
    '初始日期 ' + dates(),
  );
  const rich = container.querySelector('.bf-container [contenteditable=true]');
  verify(rich?.textContent.includes('测试正文'), '富文本回显');
  rich.focus();
  document.execCommand('insertText', false, '追加');
  await wait();
  verify(saved?.body.includes('追加'), '富文本写回');
  const toggleRich = () =>
    container.querySelector('.text-editor-box > .element-title').click();
  const preview = () =>
    container.querySelector('.text-editor-box .content-item.closed');
  const edited = saved;
  toggleRich();
  await wait();
  verify(
    preview()?.textContent.includes('追加') &&
      !container.querySelector('.bf-container') &&
      saved === edited,
    '富文本折叠应预览最新内容且不写回',
  );
  const editIcon = container.querySelector(
    '.text-editor-box button[aria-label="编辑报表说明"] .anticon-edit',
  );
  verify(editIcon, '折叠的富文本缺少编辑图标');
  editIcon.click();
  await wait();
  verify(
    container.querySelector(
      '.text-editor-box button[aria-label="收起报表说明"] .anticon-down',
    ) &&
      container
        .querySelector('.bf-container [contenteditable=true]')
        ?.textContent.includes('追加'),
    '重新展开丢失富文本',
  );
  toggleRich();
  await wait();
  mount({
    ...values,
    body: '<p><strong>统计说明</strong></p><p>甲 &amp; 乙<img alt="封面"></p>',
    day: '2025-02-29',
    at: '2027-03-01 16:42:00',
    clock: '18:20:45',
    range: {},
  });
  await wait();
  verify(
    preview()?.querySelector('strong')?.textContent === '统计说明' &&
      preview().textContent.includes('甲 & 乙') &&
      !preview().querySelector('img'),
    '折叠时应同步外部富文本并保留排版',
  );
  verify(dates() === '|2027-03-01 16:42|18:20:45||', '外部更新 ' + dates());
  const clear = container.querySelector('.ant-picker .ant-picker-clear');
  verify(clear, '缺少清空按钮');
  clear.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
  clear.click();
  await wait();
  verify(saved?.at === '', '日期时间清空');
  mount({ ...values, body: '<p><br></p>' });
  await wait();
  verify(preview()?.textContent === '暂无内容', '清空后仍显示旧的富文本');
  render(null);
  render(
    React.createElement(EditorComponent, {
      schemaData: { type: 'text-editor', title: '报表说明', readOnly: true },
      jsonData: '<p><strong>初始正文</strong></p>',
      options: { cache: false },
    }),
  );
  await wait();
  verify(
    preview()?.querySelector('strong')?.textContent === '初始正文' &&
      container.querySelector(
        '.text-editor-box button[aria-label="查看报表说明"] .anticon-eye',
      ) &&
      !container.querySelector('.bf-container'),
    '窄屏初始折叠时缺少只读富文本预览',
  );
  render(
    React.createElement(Designer, {
      data: {
        type: 'object',
        propertyOrder: ['name'],
        properties: { name: { type: 'input', title: '名称' } },
      },
    }),
  );
  container.querySelector('.anticon-setting').click();
  await wait();
  verify(document.querySelector('.advance-config-model'), '高级配置');
  render(null);
  await wait();
  verify(!document.querySelector('.advance-config-model'), '高级配置未卸载');

  const external = document.body.appendChild(document.createElement('div'));
  for (const child of [
    React.createElement(EditorComponent, {
      element: external,
      schemaData,
      jsonData: values,
      options,
    }),
    React.createElement(Designer, { element: external, data: schemaData }),
  ]) {
    render(child);
    verify(external.childElementCount > 0, '未挂载至指定容器');
    render(null);
    verify(!external.childElementCount, '外部容器卸载后仍有残留');
  }
  external.remove();
}
(async () => {
  verify(
    !('metaElemAnalyzer' in utils) &&
      !('schemaMetaList' in utils) &&
      utils.TypeDataList,
    '工具包导出',
  );
  await checkCache(Editor, clearEditorCache);
  await check(Editor, SchemaEditor);
  await checkCache(BasicEditor, clearBasicCache);
  await check(BasicEditor, BasicSchemaEditor);
  if (root) root.unmount();
  document.body.dataset.verified = 'compatibility';
})().catch((error) => {
  document.body.dataset.error = error.message;
});
