import React from 'react';
// 兼容旧项目仍显式导入 CSS 的用法，其他页面只依靠根入口自动引入样式。
import '@wibetter/json-editor/lib/index.css';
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

/**
 * #183 使用实际弹层进行操作。菜单挂在当前主题的 Portal 中，不在表单 DOM 子树里。
 * 每次只读取可见菜单，避免动效结束前点到上一行的操作。
 */
async function rowMenu(index) {
  const button = container.querySelector(
    `button[aria-label="第${index}行更多操作"]`,
  );
  verify(button, '缺少第' + index + '行更多操作');
  button.focus();
  verify(document.activeElement === button, '键盘无法聚焦行菜单');
  button.click();
  await wait();
  const menu = document.querySelector(
    `.je-array-menu:not(.ant-dropdown-hidden) [aria-label="第${index}行操作"]`,
  );
  verify(menu, '更多菜单没有打开');
  const items = Array.from(menu.querySelectorAll('[role=menuitem]'));
  verify(
    items.map((item) => item.textContent.trim()).join() ===
      '复制,上移,下移,删除',
    '行操作顺序',
  );
  return items;
}

/** 对象折叠、数组复制、跨页排序和撤销必须在默认与兼容入口表现一致。 */
async function checkPanels(EditorComponent) {
  const writes = [];
  const fields = {
    name: { type: 'input', title: '名称' },
    count: { type: 'number', title: '数量' },
    hidden: { type: 'input', onShow: 'count > 10' },
  };
  const item = {
    type: 'object',
    title: '条目',
    properties: fields,
    propertyOrder: Object.keys(fields),
  };
  const properties = {
    detail: {
      ...item,
      title: '配置',
      description: '说明',
      showKey: true,
      summaryFields: ['name', 'count', 'hidden'],
    },
    rows: {
      type: 'array',
      title: '列表',
      pageSize: 2,
      summaryField: 'count',
      summaryFields: ['name'],
      'maximum-child': 4,
      'minimum-child': 1,
      items: item,
    },
  };
  const schemaData = {
    type: 'object',
    wrapWithPanel: false,
    properties,
    propertyOrder: Object.keys(properties),
  };
  const jsonData = {
    detail: { name: '日期', count: 0, hidden: '机密' },
    rows: [
      { name: '甲', count: 0 },
      { name: '甲', count: 1 },
      { name: '乙', count: 2 },
    ],
  };
  const mount = (readOnly = false) =>
    render(
      React.createElement(EditorComponent, {
        schemaData: { ...schemaData, readOnly },
        jsonData,
        options: { cache: false, darkMode: readOnly, theme: '#635bff' },
        onChange: (value) => writes.push(value),
      }),
    );

  // 无面板根对象不应生成空标题。展开区和未选中的数组行在浅色模式使用白色背景。
  container.style.width = '320px';
  mount();
  await wait();
  const query = (selector) => container.querySelector(selector);
  const titles = () =>
    Array.from(container.querySelectorAll('.array-title-text'));
  const selected = () => query('.array-item.is-selected');
  const fold = query('.array-schema-box .je-collapse');
  verify(
    container.querySelectorAll('.je-panel-header').length === 2,
    '多余的对象面板',
  );
  verify(
    query('.je-panel-kind').textContent === '{}' &&
      query('.array-schema-box .je-panel-kind').textContent === '[]',
    '类型标识',
  );
  // 外层保留字段名和窄屏说明图标，默认面板标题不再拼接业务名称。
  const detailTitle = query('.object-schema-warp > .element-title');
  verify(
    detailTitle.querySelector('.title-text').textContent === '配置（detail）' &&
      detailTitle.querySelector('.info-icon') &&
      query('.je-array-field > .element-title .title-text').textContent ===
        '列表',
    '对象或数组的外层字段标题丢失',
  );
  verify(
    query('.je-panel-header .title-text').textContent === '对象配置' &&
      query('.array-schema-box .je-panel-header .title-text').textContent ===
        '数组配置',
    '默认面板标题错误',
  );
  verify(
    query('.array-add-child-btn').textContent.includes('新增'),
    '缺少新增文字',
  );
  verify(
    getComputedStyle(query('.array-content')).backgroundColor ===
      'rgb(255, 255, 255)' &&
      getComputedStyle(query('.array-item-header')).backgroundColor ===
        'rgb(255, 255, 255)',
    '数组默认背景',
  );
  verify(container.scrollWidth <= 321, '窄屏溢出');
  query('.je-collapse').click();
  fold.click();
  await wait();
  const objectText = query('.je-panel-summary').textContent;
  verify(
    objectText.includes('日期') &&
      objectText.includes('0') &&
      !objectText.includes('机密'),
    '对象摘要显隐',
  );
  verify(
    query('.array-schema-box .je-panel-summary').textContent === '012',
    '折叠后按配置跨页提取数值',
  );
  fold.click();
  await wait();

  // 重复行的副本落在下一页，新增的是独立行，键盘上移后稳定 ID 和焦点不变。
  const first = await rowMenu(1);
  verify(first[1].getAttribute('aria-disabled') === 'true', '第一行上移未禁用');
  first[2].click();
  await wait();
  verify(writes.length === 1 && writes[0].rows[0].count === 1, '同值行下移');
  (await rowMenu(2))[0].click();
  await wait();
  verify(writes.length === 2 && writes[1].rows.length === 4, '复制第 2 行');
  const id = selected()?.dataset.rowId;
  verify(
    id &&
      selected().dataset.index === '2' &&
      selected().contains(document.activeElement),
    '副本定位',
  );
  const activeTitle = titles()[0];
  activeTitle.dispatchEvent(
    new KeyboardEvent('keydown', {
      key: 'ArrowUp',
      altKey: true,
      bubbles: true,
    }),
  );
  await wait();
  verify(
    selected()?.dataset.rowId === id && document.activeElement === titles()[1],
    '键盘跨页排序或焦点',
  );

  // 确认删除后再撤销，只恢复被删行。取消和普通展开均不能触发写入。
  (await rowMenu(2))[3].click();
  await wait();
  verify(writes.length === 3, '未确认就删除了记录');
  const ok = document.querySelector('.ant-popconfirm .ant-btn-primary');
  verify(ok, '缺少删除确认');
  ok.click();
  await wait();
  verify(writes.length === 4 && writes[3].rows.length === 3, '确认删除');
  query('.je-array-undo button').click();
  await wait();
  verify(
    writes.length === 5 &&
      selected()?.dataset.rowId === id &&
      selected().contains(document.activeElement),
    '删除撤销',
  );
  verify(
    JSON.stringify(writes[4]) === JSON.stringify(writes[2]),
    '撤销未恢复原位置',
  );

  // 编辑恢复行时使用移动后的实际路径，原行仍保留相同的初始名称。
  const nameInput = selected().querySelector('input');
  nameInput.focus();
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value').set.call(
    nameInput,
    '新名称',
  );
  nameInput.dispatchEvent(new Event('input', { bubbles: true }));
  nameInput.blur();
  await wait();
  verify(
    writes[5]?.rows[1].name === '新名称' &&
      writes[5].rows[2].name === '甲' &&
      titles()[1].textContent.includes('新名称'),
    '排序后编辑路径或行名错误',
  );

  // 由折叠状态进入源码，提交完整数组时只更新对应路径，不保留已失效的行操作。
  fold.click();
  await wait();
  const sourceButton = query('.array-schema-box .display-source-btn');
  sourceButton.click();
  for (let i = 0; i < 15 && !query('.ace_editor'); i++) await wait();
  const ace = query('.ace_editor').env.editor;
  verify(
    !ace.getReadOnly() && fold.getAttribute('aria-expanded') === 'true',
    '折叠状态打开源码',
  );
  ace.setValue('[{"name":"源码行","count":8}]', 1);
  await wait();
  await wait();
  await wait();
  sourceButton.click();
  await wait();
  verify(
    writes.length === 7 &&
      writes[6].detail.name === '日期' &&
      titles().length === 1 &&
      titles()[0].textContent.includes('源码行'),
    '数组源码回写',
  );
  render(null);

  // 只读上级透传给子数组。可展开与浏览源码，不得展示任何结构写操作。
  mount(true);
  await wait();
  titles()[0].click();
  await wait();
  verify(
    selected() && !query('.je-row-more, .je-drag-handle, .array-add-child-btn'),
    '只读写操作',
  );
  query('.array-schema-box .display-source-btn').click();
  for (let i = 0; i < 15 && !query('.ace_editor'); i++) await wait();
  verify(
    query('.ace_editor')?.env.editor.getReadOnly() && writes.length === 7,
    '只读源码保护',
  );
  render(null);
  container.style.width = '';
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
      options: { jsonView: true, jsonViewReadOnly: false },
    }),
  );
  await wait();
  verify(
    container.querySelector('.ace_editor')?.env.editor.getReadOnly() === false,
    'options 源码开关',
  );
  render(
    React.createElement(EditorComponent, {
      schemaData: pair,
      jsonData: { name: 'a' },
      jsonView: true,
      wideScreen: true,
      options: { cache: false },
    }),
  );
  verify(
    container.querySelector('.mobile-screen-element-warp') &&
      !container.querySelector('.ace_editor'),
    '忽略旧版顶层展示参数',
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
      // titleStyle 和 showKey 只作用于卡片外的字段标题，长面板标题独立截断。
      titleStyle: { 'font-size': '15px' },
      showKey: true,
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
    for (const [key, { title }] of Object.entries(panels)) {
      const toggle = container.querySelector(
        `button[aria-label="折叠${title}"]`,
      );
      verify(toggle, `缺少${title}折叠按钮`);
      const header = toggle.parentElement;
      const arrow = toggle
        .querySelector('.close-operate-btn')
        .getBoundingClientRect();
      const bounds = header.getBoundingClientRect();
      // 标题使用原来的字段布局，宽屏和面板并排，窄屏在面板上方。
      const field = header.parentElement.previousElementSibling;
      const fieldBounds = field.getBoundingClientRect();
      verify(
        field.matches('.element-title') &&
          field.style.fontSize === '15px' &&
          field.querySelector('.title-text').textContent ===
            `${title}（${key}）` &&
          header.querySelector('.title-text').textContent === common.boxTitle &&
          (wideScreen
            ? fieldBounds.right <= bounds.left &&
              Math.abs(fieldBounds.top - bounds.top) <= 2
            : fieldBounds.bottom <= bounds.top),
        `${title}字段标题、样式或布局错误`,
      );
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
    // 宽屏配置嵌入窄栏时，标题需要跟随卡片换行，避免仍占用固定的左栏。
    if (wideScreen) {
      container.style.width = '320px';
      for (const header of container.querySelectorAll('.je-panel-header')) {
        const field = header.parentElement.previousElementSibling;
        verify(
          getComputedStyle(field).textAlign === 'left' &&
            field.getBoundingClientRect().bottom <=
              header.getBoundingClientRect().top &&
            container.scrollWidth <= 321,
          '窄栏字段标题与面板未对齐',
        );
      }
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
  // 行内只保留一个菜单入口，复制、上下移及删除由相同的键盘焦点进入。
  const more = container.querySelector('button[aria-label="第1行更多操作"]');
  more.focus();
  verify(document.activeElement === more, '键盘无法从行标题进入数组操作');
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
    headers: { Accept: 'json', 'X-Trace': 'example' },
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
  // 在完整包和轻量包中确认重复键能够定位首行，修复后仍按原有协议保存一次。
  const dialog = document.querySelector('.je-api-dialog');
  dialog.querySelectorAll('.ant-tabs-tab')[1].click();
  await wait();
  const headerKeys=dialog.querySelectorAll('input[placeholder=Key]');
  const editKey = value => {
    headerKeys[1].focus();
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(headerKeys[1],value);
    headerKeys[1].dispatchEvent(new Event('input',{bubbles:true}));
  };
  editKey('accept');
  dialog.querySelector('.ant-btn-primary').click();
  // API 校验先切换页签，再通过 requestAnimationFrame 定位。等待实际焦点移动，避免虚拟时钟先行。
  for (let i = 0; i < 10 && document.activeElement !== headerKeys[0]; i++) {
    await wait();
  }
  verify(document.activeElement===headerKeys[0] && changes.length===0,'API 重复键首行定位');
  editKey('X-Trace');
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
  // 单行同时是首尾，两种移动方向都应禁用，复制仍可使用。
  const actions = await rowMenu(1);
  verify(
    actions
      .slice(1, 3)
      .every((action) => action.getAttribute('aria-disabled') === 'true'),
    '单行移动边界',
  );
  actions[0].click();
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
  // #183 包根入口和历史转发路径都应通过面板交互断言。
  await checkPanels(Editor);
  await checkPanels(BasicEditor);
  await checkCache(Editor, clearEditorCache);
  await check(Editor, SchemaEditor);
  await checkCache(BasicEditor, clearBasicCache);
  await check(BasicEditor, BasicSchemaEditor);
  if (root) root.unmount();
  document.body.dataset.verified = 'compatibility';
})().catch((error) => {
  document.body.dataset.error = error.message;
});
