import React from 'react';
import ReactDOM from 'react-dom';
import { TypeDataList } from '@wibetter/json-utils';
import Editor from '@wibetter/json-editor';
import css from '@wibetter/json-editor/lib/index.css';
import SchemaEditor, { schemaRegistry } from '@wibetter/json-schema-editor';

document.head.appendChild(document.createElement('style')).textContent = css;
const root = document.getElementById('root');
const wait = () => new Promise((resolve) => setTimeout(resolve, 50));
/** 默认在当前编辑器中定位控件；日期浮层渲染在 document 下，调用时单独指定范围。 */
function find(selector, scope = root) {
  const el = scope.querySelector(selector);
  if (!el) throw Error('缺少控件 ' + selector);
  return el;
}
/** 调用原生 setter 后派发输入事件，保留焦点以便测试编辑期间的键盘操作。 */
function typeValue(el, value) {
  el.focus();
  Object.getOwnPropertyDescriptor(Object.getPrototypeOf(el), 'value').set.call(
    el,
    value,
  );
  el.dispatchEvent(new Event('input', { bubbles: true }));
}
/** 用失焦结束本次编辑，同时覆盖即时更新的控件和按失焦提交的长度输入。 */
function input(el, value) {
  typeValue(el, value);
  el.blur();
}
function expect(value, expected, context) {
  if (JSON.stringify(value) !== JSON.stringify(expected))
    throw Error(context + ': ' + JSON.stringify(value));
}

/** JSON 与下拉框共用标题列，工具栏悬浮在源码区内，不能挤占布局或拦截隐藏区域的点击。 */
function checkJsonToolbar() {
  for (const wideScreen of [false, true]) {
    const writes = [];
    ReactDOM.render(
      React.createElement(Editor, {
        schemaData: {
          type: 'object',
          propertyOrder: ['group', 'extra'],
          properties: {
            group: { type: 'select', title: '分组维度', options: [{ label: '地区', value: 'city' }] },
            extra: { type: 'json', title: '扩展参数'.repeat(12), description: '图表选项' },
          },
        },
        jsonData: { group: 'city', extra: { animation: { easing: { duration: 700 } } } },
        options: { cache: false, wideScreen },
        onChange: (next) => writes.push(next),
      }),
      root,
    );
    const title = find('.je-json-field > .element-title');
    const viewport = find('.je-json-field > .content-item .je-json-viewport');
    const tools = find('.je-json-tools', viewport);
    const buttons = [...tools.querySelectorAll('button')];
    expect(title.querySelector('.je-json-tools'), null, '标题不包含操作按钮');
    expect(getComputedStyle(tools).pointerEvents, 'none', '隐藏时不拦截源码区点击');
    expect(buttons.map((button) => button.getAttribute('aria-label')),
      ['格式化', '只看顶层', '展开至第 2 层', '全部展开'], '四个操作保留可访问名称');
    expect(buttons.every((button) => button.querySelector('svg') && !button.textContent), true, '仅显示图标');
    for (const size of [640, 240]) {
      root.style.width = size + 'px';
      const rect = viewport.getBoundingClientRect();
      const actions = tools.getBoundingClientRect();
      expect(getComputedStyle(tools).position === 'absolute' &&
        rect.right - actions.right >= 0 && rect.right - actions.right <= 12 &&
        actions.top >= rect.top && actions.top - rect.top <= 12 &&
        actions.left >= rect.left && root.scrollWidth <= size + 1, true, 'JSON 操作悬浮在编辑区右上角');
      // 与相邻控件比较实际位置，防止独立覆盖标题样式后宽屏再次退化为上下布局。
      if (wideScreen && size === 640) {
        const select = find('.select-box').getBoundingClientRect();
        const otherTitle = find('.select-box').closest('.wide-screen-element-warp').querySelector('.element-title');
        expect(title.getBoundingClientRect().right, otherTitle.getBoundingClientRect().right, '标题右边缘对齐');
        expect(getComputedStyle(title).textAlign, 'right', '宽屏标题右对齐');
        expect(rect.left, select.left, '编辑区与下拉框左边缘对齐');
      }
    }
    // Tab 进入工具栏时仍能操作，回到编辑区后恢复隐藏状态。
    buttons[0].focus();
    expect(getComputedStyle(tools).pointerEvents, 'auto', '键盘聚焦时显示工具栏');
    buttons[0].blur();
    expect(getComputedStyle(tools).pointerEvents, 'none', '键盘移出时收起工具栏');
    // 同一份草稿依次格式化、查看两级结构和展开，检查折叠位置与原文保持独立。
    const ace = find('.ace_editor').env.editor;
    ace.setValue('{"animation":{"easing":{"duration":700}}}', -1);
    buttons[0].click();
    const formatted = ace.getValue();
    expect(formatted.includes('\n  "animation"'), true, '图标格式化草稿');
    buttons[1].click();
    expect(ace.session.getAllFolds().map((fold) => fold.start.row), [1], '只看顶层');
    buttons[2].click();
    expect(ace.session.getAllFolds().map((fold) => fold.start.row), [2], '展开至第二层');
    buttons[3].click();
    expect([ace.getValue(), ace.session.getAllFolds().length], [formatted, 0], '全部展开不修改原文');
    ReactDOM.unmountComponentAtNode(root);
    expect(writes.length, 0, '排版和折叠不提交新数据');
  }
  root.style.width = '';
}

/** 从发布包挂载设计器和表单，验证同一组字段的注册、已有数据回显及用户交互后的 JSON。 */
async function check() {
  checkJsonToolbar();
  const types = [
    'date-range',
    'slider',
    'text-style',
    'flex-style',
    'border',
    'border-radius',
    'background-style',
  ];
  for (const type of types)
    expect(schemaRegistry.getDefaultSchema(type).type, type, '内置注册');
  // 标准类型的默认值也可由只依赖 json-utils 的调用方取得，两端的新建配置应完全一致。
  for (const type of ['date-range', 'slider', 'flex-style']) {
    expect(
      schemaRegistry.getDefaultSchema(type),
      TypeDataList[type],
      type + ' 标准模板',
    );
  }
  const properties = Object.fromEntries(
    types.map((type, i) => ['f' + i, schemaRegistry.getDefaultSchema(type)]),
  );
  ReactDOM.render(
    React.createElement(SchemaEditor, {
      data: {
        type: 'object',
        properties,
        propertyOrder: Object.keys(properties),
      },
    }),
    root,
  );
  await wait();
  expect(
    root.querySelectorAll('.schema-item-form .anticon-setting').length,
    types.length,
    '设计器高级设置',
  );
  ReactDOM.unmountComponentAtNode(root);

  let data = {
    width: '288px',
    gap: '1.5rem',
    lockedWidth: '80%',
    calendar: { rangeStart: '2026-02-02', rangeEnd: '2026-02-11', other: 1 },
    layout: { flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 8 },
    spacing: { margin: '4px 4px 4px 4px', padding: '1px 2px 3px 4px', quantity: 'px' },
    opacity: 0.2,
    size: 0.2,
    text: { 'font-family': 'serif', hidden: 5 },
    frame: { border: '1px dashed rgb(201,127,127)' },
    typography: { textDecoration: 'overline', color: '#480a0a' },
    column: {
      borderRadius: '4px',
      borderWidth: 0,
      shadowOffsetY: -3,
      keep: 'OK',
    },
    flatStyle: { fontSize: 18 },
    theme: {
      background: 'linear-gradient(red, black)',
      boxShadow: 'none',
    },
    css: { '&:hover': { color: 'red' } },
    time: { start: '01:30', end: '04:45' },
    datetime: { start: '2026-03-04 12:34', end: '2026-03-05 01:23' },
  };
  const column = {
    stroke: { type: 'border', bindToParent: true },
    shade: {
      type: 'background-style',
      styleMode: 'chart',
      bindToParent: true,
    },
    borderRadius: { type: 'border-radius' },
  };
  const fields = {
    // 同时挂载普通数值、可选项和只读三种单位输入，验证多个字段不会共用单位或草稿。
    width: { ...TypeDataList.quantity, title: '图形宽度' },
    gap: {
      ...TypeDataList.quantity,
      autoComplete: true,
      options: [{ value: '12' }, { value: '16' }],
    },
    lockedWidth: { ...TypeDataList.quantity, readOnly: true },
    calendar: { type: 'date-range' },
    opacity: { type: 'slider', minimum: 0, maximum: 1, step: 0.1 },
    size: { type: 'number', step: 0.1, precision: 1 },
    text: { type: 'text-style', fields: ['fontFamily', 'fontSize'] },
    layout: { type: 'flex-style' },
    spacing: TypeDataList['padding-margin'],
    lockedLayout: { type: 'flex-style', readOnly: true },
    frame: { type: 'border', borderMode: 'theme' },
    aliasFrame: {
      type: 'border-style',
      borderMode: 'theme',
      default: { border: '1px solid red' },
    },
    typography: { type: 'text-style' },
    lockedText: { type: 'text-style', readOnly: true },
    column: {
      type: 'object',
      properties: column,
      propertyOrder: Object.keys(column),
    },
    flatStyle: { type: 'background-style' },
    theme: { type: 'background-style' },
    css: { type: 'background-style', styleMode: 'custom-css' },
    time: {
      type: 'date-range',
      timeType: 'time',
      startKey: 'start',
      endKey: 'end',
    },
    datetime: {
      type: 'date-range',
      timeType: 'date-time',
      startKey: 'start',
      endKey: 'end',
      readOnly: true,
    },
  };
  const writes = [];
  ReactDOM.render(
    React.createElement(Editor, {
      schemaData: {
        type: 'object',
        properties: fields,
        propertyOrder: Object.keys(fields),
      },
      jsonData: data,
      options: { cache: false, theme: '#663399' },
      onChange: (next) => {
        writes.push(next);
        data = next;
      },
    }),
    root,
  );
  await wait();
  const group = (key) => find('[id$="-' + key + '"]');
  const named = (key, label) =>
    find('[aria-label="' + label + '"]', group(key));

  // 编辑时保留草稿，方向键使用刚输入的数值，回车后的失焦不再写回相同数据。
  const width = named('width', '图形宽度数值');
  const unit = find('.je-quantity-unit .ant-select-selector', group('width'));
  expect([width.value, unit.textContent], ['288', 'px'], '数值和单位分开回显');
  const changes = writes.length;
  typeValue(width, '123');
  expect(writes.length, changes, '输入中不提前提交');
  width.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }));
  expect(data.width, '124px', '方向键按当前输入微调');
  typeValue(width, '-1.25');
  width.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
  expect(data.width, '-1.25px', '回车提交负小数');
  width.blur();
  expect(writes.length, changes + 2, '失焦不重复写回');

  // 更换单位只替换后缀，清空保留本地单位，重新输入 0 时不丢失数值。
  unit.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
  await wait();
  find('.ant-select-item-option[title="rem"]', document).click();
  expect(data.width, '-1.25rem', '更换单位保留小数');
  input(width, '');
  expect(data.width, '', '清空不保留孤立后缀');
  input(width, '0');
  expect(data.width, '0rem', '清空后继续使用刚选的单位');
  input(find('.je-quantity-value input', group('gap')), '2.5');
  expect(data.gap, '2.5rem', '自动补全保留单位');
  expect(group('lockedWidth').querySelectorAll('.je-quantity input:disabled').length, 2, '只读数值和单位同时禁用');

  const layout = group('layout');
  const rows = [...layout.querySelectorAll('[role=group]')];
  expect(rows.map(row => row.querySelectorAll('button').length), [4, 5, 5], '三行对齐选项');
  expect(rows.map(row => find('[aria-pressed=true]', row).value), ['column', 'center', 'center'], '已有布局回显');
  const edits = writes.length;
  find('[value=column-reverse]', rows[0]).click();
  expect(find('[value=flex-start]', rows[1]).getAttribute('aria-label'), '底部对齐', '反向主轴起点');
  expect(find('[value=flex-start]', rows[2]).getAttribute('aria-label'), '左对齐', '反向不改变交叉轴');
  find('[value=space-between]', rows[1]).click();
  find('[value=baseline]', rows[2]).click();
  find('[value=baseline]', rows[2]).click();
  expect(data.layout, { flexDirection: 'column-reverse', justifyContent: 'space-between', alignItems: 'baseline', gap: 8 }, '按属性写回并保留其他样式');
  expect([...group('lockedLayout').querySelectorAll('button:disabled')].length, 14, '只读对齐');
  find('button[value=column]', group('lockedLayout')).click();
  expect(writes.length - edits, 3, '只读和重复选择不产生回调');
  const spacing = group('spacing');
  input(find('input[name="layoutMargin"]', spacing), '8');
  expect(data.spacing.margin, '8px 8px 8px 8px', '统一修改四边外边距');
  expect(data.spacing.padding, '1px 2px 3px 4px', '内外边距独立');
  find('.Style-PaddingAndMargin-label-custom', spacing).click();
  const top = find('.Style-PaddingAndMargin-custom-paddingTop', spacing);
  top.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
  for (let i = 0; i < 10 && !document.querySelector('input[name="layoutPaddingTop"]'); i++) await wait();
  input(find('input[name="layoutPaddingTop"]', document), '9');
  expect(data.spacing.padding, '9px 2px 3px 4px', '单独修改上内边距');
  top.dispatchEvent(new MouseEvent('mouseout', { bubbles: true }));
  const endpoints = (key) =>
    [...group(key).querySelectorAll('input')].map((e) => e.value);
  expect(endpoints('time'), ['01:30', '04:45'], '时间回显');
  expect(
    endpoints('datetime'),
    ['2026-03-04 12:34', '2026-03-05 01:23'],
    '日期时间回显',
  );
  expect(find('input', group('datetime')).disabled, true, '只读');
  expect(endpoints('calendar'), ['2026-02-02', '2026-02-11'], '日期回显');
  // 选择器清空和重选都以端点对提交。通过通知次数检查宿主不会观察到只更新一端的中间状态。
  const before = writes.length;
  find('.ant-picker-clear', group('calendar')).dispatchEvent(
    new MouseEvent('mousedown', { bubbles: true }),
  );
  find('.ant-picker-clear', group('calendar')).click();
  await wait();
  expect(
    [data.calendar.rangeStart, data.calendar.rangeEnd, data.calendar.other],
    ['', '', 1],
    '原子清空范围',
  );
  expect(writes.length - before, 1, '日期范围通知次数');

  find('input', group('calendar')).click();
  await wait();
  const days = [
    ...document.querySelectorAll(
      '.ant-picker-dropdown:not(.ant-picker-dropdown-hidden) .ant-picker-cell-in-view[title]',
    ),
  ];
  if (days.length < 3) throw Error('日期选择面板未打开');
  const selectedDates = [days[1].title, days[2].title];
  days[1].click();
  await wait();
  find(
    '.ant-picker-dropdown:not(.ant-picker-dropdown-hidden) td[title="' +
      selectedDates[1] +
      '"]',
    document,
  ).click();
  await wait();
  expect(
    [data.calendar.rangeStart, data.calendar.rangeEnd],
    selectedDates,
    '一次选择起止日期',
  );

  // 从滑块的键盘入口与数字输入的按钮入口分别增加小数步长，比较写回的 JSON 数值。
  find('[role=slider]').dispatchEvent(
    new KeyboardEvent('keydown', {
      key: 'ArrowRight',
      keyCode: 39,
      bubbles: true,
    }),
  );
  await wait();
  expect(data.opacity, 0.3, '滑块步长');
  find('.number-btn.plus').click();
  expect(data.size, 0.3, '数字步长');

  input(named('text', '字体族'), 'monospace');
  input(named('text', '字号'), '14.05');
  expect(
    [data.text['font-family'], data.text.fontSize, data.text.hidden],
    ['monospace', 14.05, 5],
    '字体子项',
  );
  expect(group('text').querySelector('[aria-label="字重"]'), null, '子项裁剪');

  // 组合装饰、切换互斥对齐，再取消覆盖值，检查控件状态与提交的数据一致。
  const press = (label) => named('typography', label).click();
  const toggle = named('typography', '更多字体样式');
  expect(toggle.getAttribute('aria-expanded'), 'false', '初始收起');
  expect(
    group('typography').querySelector('.je-text-tools'),
    null,
    '收起时隐藏工具',
  );
  expect(
    group('text').querySelector('.je-text-toggle'),
    null,
    '没有更多子项时隐藏入口',
  );
  toggle.click();
  press('下划线');
  press('删除线');
  press('下划线');
  expect(
    data.typography.textDecoration,
    'overline line-through',
    '组合文字装饰',
  );
  press('斜体');
  expect(
    named('typography', '斜体').getAttribute('aria-pressed'),
    'true',
    '斜体选中',
  );
  const countBeforeToggle = writes.length;
  toggle.click();
  toggle.click();
  expect(writes.length, countBeforeToggle, '展开收起不写回');
  expect(
    named('typography', '斜体').getAttribute('aria-pressed'),
    'true',
    '再次展开保留选中状态',
  );
  press('左对齐');
  press('两端对齐');
  press('底部对齐');
  input(named('typography', '行高'), '1.5em');
  expect(
    [
      data.typography.textAlign,
      data.typography.verticalAlign,
      data.typography.lineHeight,
    ],
    ['justify', 'bottom', '1.5em'],
    '水平和垂直对齐及行高',
  );
  press('斜体');
  expect(data.typography.fontStyle, undefined, '恢复继承的斜体');
  expect(named('lockedText', '文字颜色').disabled, true, '只读色块');
  named('lockedText', '更多字体样式').click();
  expect(named('lockedText', '居中').disabled, true, '只读对齐');

  // 直接把回调对象写入 DOM 样式，验证全部、单边和重新合并三种状态。
  const line = '2px dashed rgb(201,127,127)';
  expect(named('frame', '边框粗细').value, '1px', '回显合并边框');
  const beforeBorder = writes.length;
  input(named('frame', '边框粗细'), '2');
  expect(writes.length - beforeBorder, 1, '批量编辑只通知一次');
  expect(data.frame, { border: line }, '自动补单位并合并四边');
  const style = Object.assign(document.createElement('div').style, data.frame);
  expect(
    [style.borderLeftWidth, style.borderBottomStyle, style.borderRightColor],
    ['2px', 'dashed', 'rgb(201, 127, 127)'],
    '浏览器识别合并边框',
  );
  named('frame', '上边').click();
  input(named('frame', '边框粗细'), '0');
  named('frame', '全部').click();
  expect(named('frame', '边框粗细').value, '', '混合粗细');
  expect(named('frame', '边框颜色').title, 'rgb(201,127,127)', '回显共同颜色');
  const split = Object.assign(document.createElement('div').style, data.frame);
  expect(
    [data.frame.border, split.borderTopWidth, split.borderRightWidth, split.borderLeftStyle],
    [undefined, '0px', '2px', 'dashed'],
    '浏览器识别分边样式',
  );
  named('frame', '上边').click();
  input(named('frame', '边框粗细'), '');
  expect(data.frame.borderTop, 'dashed rgb(201,127,127)', '清空单边保留线型和颜色');
  input(named('frame', '边框粗细'), '2px');
  expect(data.frame, { border: line }, '单边改回相同值时自动合并');

  // 同一柱条上编辑描边、阴影、圆角，检查其余属性仍在且输出中只包含报表数据键。
  named('stroke', '边框颜色').click();
  await wait();
  input(find('[aria-label="边框颜色值"]', document), '#123456');
  named('stroke', '边框颜色').click();
  input(named('shade', '水平偏移'), '-5');
  expect(
    [data.column.borderColor, data.column.shadowOffsetX, data.column.keep],
    ['#123456', -5, 'OK'],
    '并排编辑同一柱条',
  );
  expect(
    'stroke' in data.column || 'shade' in data.column,
    false,
    '虚拟面板未进入 JSON',
  );
  named('borderRadius', '独立四角').click();
  expect(named('borderRadius', '圆角').disabled, true, '分角时禁用统一输入');
  expect(
    Object.values(data.column.borderRadius),
    ['4px', '4px', '4px', '4px'],
    '展开单值圆角',
  );
  input(named('borderRadius', '右下'), '0');
  expect(
    data.column.borderRadius['bottom-right-border-radius'],
    0,
    '独立角更新',
  );
  expect(
    data.column.borderRadius['top-left-border-radius'],
    '4px',
    '未编辑的角保留单位',
  );

  input(named('borderRadius', '左下'), '15%');
  expect(
    data.column.borderRadius['bottom-left-border-radius'],
    '15%',
    '左下位置与单位',
  );
  named('borderRadius', '统一圆角').click();
  expect(data.column.borderRadius, '4px', '切回统一采用左上值');
  expect(
    group('borderRadius').querySelector('.je-radius-corners'),
    null,
    '统一模式收起分角输入',
  );

  // 与字体样式共用一个对象时，只改动实际编辑的 CSS 属性。
  expect(named('flatStyle', '背景颜色').value, '', '无背景时显示空颜色输入框');
  named('flatStyle', '选择背景颜色');
  input(named('flatStyle', '背景颜色'), '#123456');
  expect(
    [data.flatStyle.background, data.flatStyle.fontSize],
    ['#123456', 18],
    '保留同层字体属性',
  );

  input(named('flatStyle', '背景颜色'), '');
  expect(data.flatStyle, { fontSize: 18 }, '清空后恢复无背景并保留其他样式');
  expect(named('flatStyle', '背景颜色').value, '', '恢复无背景后颜色输入框仍可用');

  // 直接读取样式对象，修改渐变时保留已有阴影。
  expect(
    group('theme').querySelector('.ant-radio-group'),
    null,
    '移除状态切换',
  );
  expect(
    named('theme', '渐变').value,
    'linear-gradient(red, black)',
    '回显渐变背景',
  );
  input(named('theme', '渐变'), 'linear-gradient(45deg, red, blue)');
  expect(
    data.theme,
    {
      background: 'linear-gradient(45deg, red, blue)',
      boxShadow: 'none',
    },
    '写回扁平对象',
  );
  async function chooseShadow(label) {
    find(
      '.ant-select-selector',
      find('.je-shadow-row', group('theme')),
    ).dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
    await wait();
    find('.ant-select-item-option[title="' + label + '"]', document).click();
  }
  await chooseShadow('阴影md');
  expect(
    data.theme.boxShadow,
    '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    '扁平阴影预设',
  );
  find('.ant-select-selector', group('theme')).dispatchEvent(
    new MouseEvent('mousedown', { bubbles: true }),
  );
  await wait();
  find('.ant-select-item-option[title="图片"]', document).click();
  input(named('theme', '背景图片'), 'https://example.com/banner.png');
  expect(
    data.theme.background,
    'url("https://example.com/banner.png")',
    '图片背景',
  );
  await chooseShadow('无阴影');
  expect(
    data.theme,
    { background: 'url("https://example.com/banner.png")', boxShadow: 'none' },
    '扁平背景和阴影',
  );
  // 先提交错误语法，再提交带选择器和优先级的合法 CSS，分别验证草稿与已保存对象。
  input(named('css', '自定义 CSS'), 'a {');
  find('button', group('css')).click();
  find('[role=alert]', group('css'));
  expect(data.css, { '&:hover': { color: 'red' } }, '无效 CSS 保留旧值');
  input(named('css', '自定义 CSS'), '&:hover { color: blue !important; }');
  find('button', group('css')).click();
  expect(data.css, { '&:hover': { color: 'blue !important' } }, 'CSS 写回对象');
  // 四类样式选择器共用取色面板。每次选择只写一次，检查各自协议以及同层数据。
  async function chooseColor(key, label, swatch) {
    const trigger = named(key, label);
    trigger.click();
    await wait();
    const before = writes.length;
    const panel = find('.je-color-panel', document);
    expect(
      getComputedStyle(panel).getPropertyValue('--brand-color').trim(),
      '#663399',
      '弹层继承实例主题',
    );
    find('[aria-label="' + swatch + '"]', panel).click();
    expect(writes.length, before + 1, key + ' 仅提交一次');
    trigger.click();
    await wait();
  }
  await chooseColor('typography', '文字颜色', '品牌色 · 主色');
  expect(data.typography.color, 'var(--brand-color)', '文字保存品牌色引用');
  expect(data.typography.lineHeight, '1.5em', '保留行高');
  expect(
    getComputedStyle(find('span', named('typography', '文字颜色')))
      .backgroundColor,
    'rgb(102, 51, 153)',
    '主题色回显',
  );
  await chooseColor('typography', '文字颜色', '清除颜色');
  expect('color' in data.typography, false, '清除字体颜色覆盖');
  await chooseColor('frame', '边框颜色', '线条 · 浅色');
  expect(
    data.frame.borderTop,
    '2px dashed var(--color-border-light)',
    '单边颜色',
  );
  expect(data.frame.borderLeft, line, '保留其他边');
  await chooseColor('aliasFrame', '边框颜色', '品牌色 · 悬停');
  expect(
    data.aliasFrame,
    { border: '1px solid var(--brand-color-hover)' },
    'border-style 兼容名称',
  );
  await chooseColor('stroke', '边框颜色', '品牌色 · 主色');
  await chooseColor('shade', '选择阴影颜色', '文字 · 辅助');
  await chooseColor('shade', '选择背景颜色', '品牌色 · 背景');
  expect(
    [
      data.column.borderColor,
      data.column.shadowColor,
      data.column.backgroundColor,
      data.column.shadowOffsetX,
      data.column.keep,
    ],
    [
      'var(--brand-color)',
      'var(--color-text-secondary)',
      'var(--brand-color-tint)',
      -5,
      'OK',
    ],
    '图表同层描边、背景和阴影',
  );
  await chooseColor('flatStyle', '选择背景颜色', '成功 · 浅色');
  expect(
    data.flatStyle,
    { fontSize: 18, background: 'var(--color-bg-success-tint)' },
    '容器背景',
  );
  expect(
    named('flatStyle', '背景颜色').value,
    'var(--color-bg-success-tint)',
    '颜色输入框跟随色板',
  );
  await chooseColor('flatStyle', '选择背景颜色', '清除颜色');
  expect(data.flatStyle, { fontSize: 18 }, '色板清除后保留同级样式');
  ReactDOM.unmountComponentAtNode(root);
  document.body.dataset.verified = 'style-controls';
}
check().catch((error) => {
  document.body.dataset.failure = error.message;
});
