import React from 'react';
import ReactDOM from 'react-dom';
import Editor from '@wibetter/json-editor';
import BasicEditor from '@wibetter/json-editor/esm/basic.mjs';
import SchemaEditor from '@wibetter/json-schema-editor';
import css from '@wibetter/json-editor/lib/index.css';

// 加载发布包样式，才能验证内容列的换行、长标签省略和弹层的实际宽度。
document.head.appendChild(document.createElement('style')).textContent = css;
const root = document.getElementById('root');
const wait = (ms = 50) => new Promise(resolve => setTimeout(resolve, ms));
function find(selector, scope = document) {
  const node = scope.querySelector(selector);
  if (!node) throw Error('缺少 ' + selector);
  return node;
}
function expect(value, expected, label) {
  if (value !== expected) throw Error(label + ' ' + JSON.stringify({value, expected}));
}
function same(actual, expected, label) {
  expect(JSON.stringify(actual), JSON.stringify(expected), label);
}
function type(node, text) {
  Object.getOwnPropertyDescriptor(Object.getPrototypeOf(node), 'value').set.call(node, text);
  node.dispatchEvent(new Event('input', {bubbles: true}));
}
function press(node, key) {
  node.dispatchEvent(new KeyboardEvent('keydown', {key, bubbles: true}));
}
async function open(scope = root) {
  find('.je-input-table-trigger', scope).click();
  await wait();
  return find('.je-input-table-panel');
}

async function design() {
  let schema = {type: 'object', properties: {field: {type: 'input', title: 'API 字段'}}, propertyOrder: ['field']};
  ReactDOM.render(React.createElement(SchemaEditor, {
    data: schema, onChange: next => { schema = next; },
  }), root);
  find('.ant-select-selector').dispatchEvent(new MouseEvent('mousedown', {bubbles: true}));
  type(find('.ant-select-selection-search-input'), 'input-table');
  find('.ant-select-item-option[title="表格选择"]').click();
  find('.anticon-setting').click();
  const settings = find('.advance-config-model');
  const options = schema.properties.field.options;
  const editOptions = rows => find('[id$="-options"] .ace_editor', settings).env.editor.setValue(JSON.stringify(rows));
  editOptions([options[0], options[0]]);
  await wait(350);
  expect(find('[role=alert]', settings).textContent.includes('重复'), true, '提示重复键');
  editOptions([{}]);
  await wait(350);
  expect(find('[role=alert]', settings).textContent.includes('第 1 行'), true, '提示缺少键');
  editOptions(options);
  await wait(350);
  find('tbody tr', await open(settings)).click();
  same(schema.properties.field.default, options[0], '默认值保存完整行');
  const toggle = find('[id$="-multiple"] button', settings);
  toggle.click();
  await wait();
  same(schema.properties.field.default, [options[0]], '切换多选转换已有默认值');
  const panel = await open(settings);
  panel.querySelectorAll('tbody tr')[1].click();
  same(schema.properties.field.default, options, '设计器可选择多个默认选项');
  press(find('input', panel), 'Escape');
  toggle.click();
  await wait();
  same(schema.properties.field.default, options[0], '恢复单选保留第一个默认选项');
  [...document.querySelectorAll('button')].find(el => el.textContent.includes('保存并关闭')).click();
  ReactDOM.unmountComponentAtNode(root);
  return schema.properties.field;
}

async function check(EditorComponent, schema) {
  let writes = [];
  let field = schema;
  let data = {field: {...schema.options[0]}, rows: [{chosen: ''}]};
  function render() {
    const row = {type: 'object', properties: {chosen: field}, propertyOrder: ['chosen']};
    ReactDOM.render(React.createElement(EditorComponent, {
      schemaData: {type: 'object', properties: {field, rows: {type: 'array', items: row}}, propertyOrder: ['field','rows']},
      jsonData: data, options: {cache: false}, onChange: next => writes.push(next),
    }), root);
  }
  render();
  const fieldBox = find('[id$="-field"]', root);
  const trigger = find('.je-input-table-trigger', fieldBox);
  document.body.style.paddingBlock = '1800px';
  trigger.scrollIntoView({block: 'center'});
  const before = window.scrollY;
  expect(before > 0, true, '长页面已滚动到表单');
  let panel = await open(fieldBox);
  expect(document.activeElement, find('input', panel), '首次展开聚焦搜索框');
  expect(window.scrollY, before, '首次展开保留页面滚动位置');
  expect([...panel.querySelectorAll('th')].map(th => th.textContent).join('/'), 'API字段/字段类型', '表头');
  type(find('input', panel), ' 文本 ');
  expect(panel.querySelectorAll('tbody tr').length, 1, '跨列过滤');
  find('tbody tr', panel).click();
  expect(writes.length, 1, '单次写回');
  same(writes[0].field, schema.options[1], '选中字段保存整行');
  expect(trigger.textContent, '文本', '优先回显 label');
  expect(window.scrollY, before, '单选收起保留页面滚动位置');
  document.body.style.paddingBlock = '';
  panel = await open(fieldBox);
  expect(find('tr[aria-selected=true]', panel).cells[0].textContent, 'name', '再次打开选中行');
  type(find('input', panel), '不匹配');
  expect(find('[role=status]', panel).textContent, '无匹配选项', '空搜索');
  press(find('input', panel), 'Escape');
  expect(trigger.getAttribute('aria-expanded'), 'false', 'Esc 关闭');
  panel = await open(fieldBox);
  expect(find('input', panel).value, '', '再次打开清除搜索');
  document.body.dispatchEvent(new MouseEvent('mousedown', {bubbles: true}));
  document.body.dispatchEvent(new PointerEvent('pointerdown', {bubbles: true}));
  await wait();
  expect(trigger.getAttribute('aria-expanded'), 'false', '点击外部关闭');
  expect(writes.length, 1, '取消不写回');
  find('.je-input-table-clear', fieldBox).click();
  data = writes[writes.length - 1];
  expect(data.field, '', '清空');
  ReactDOM.unmountComponentAtNode(root);
  render();
  expect(find('.je-input-table-trigger').textContent, '请选择', '重新挂载保留显式清空');

  field = {...schema, columns: [{name: 'label'}],
    options: [{key: 0, label: 'Numeric'}, {key: '0', label: 'Text', meta: {unit: '元'}}]};
  data = {...data, field: {key: 0, label: 'Numeric'}};
  writes = [];
  render();
  expect(find('.je-input-table-trigger').textContent, 'Numeric', '外部数字值');
  panel = await open();
  type(find('input', panel), ' teXT ');
  press(find('input', panel), 'ArrowDown');
  expect(document.activeElement, find('tbody tr', panel), '方向键移动焦点');
  press(document.activeElement, 'Enter');
  same(writes[0].field, field.options[1], '键盘写入完整对象及未展示字段');
  field = {...field, options: []};
  render();
  expect(find('.je-input-table-trigger').textContent, 'Text', '候选缺失时按已存对象回显');
  field = {...field, options: [{key: '0', label: '新标签'}, {key: 0, label: '数字'}], showSearch: false, allowClear: false};
  render();
  expect(find('.je-input-table-trigger').textContent, '新标签', '候选更新时匹配标签');
  expect(root.querySelector('.je-input-table-clear'), null, '禁用清空');
  expect(writes.length, 1, '宿主更新不写回');
  const arrayRow = find('.array-item-content', root);
  if (arrayRow.classList.contains('closed')) arrayRow.previousElementSibling.click();
  panel = await open(arrayRow);
  expect(panel.querySelector('input'), null, '禁用搜索');
  panel.querySelectorAll('tbody tr')[1].click();
  same(writes[1].rows[0].chosen, field.options[1], '数组行内写入整行');
  same(writes[1].field, writes[0].field, '同级字段独立');
  field = {...field, readOnly: true};
  render();
  expect(find('.je-input-table-trigger').disabled, true, '只读回显');
  ReactDOM.unmountComponentAtNode(root);
}

/** 宿主面板独立于浏览器窗口伸缩。长标签在宽栏应填满剩余空间，窄栏不能撑出滚动条。 */
async function checkWidth(EditorComponent) {
  const option = {key: 'long', label: '很长的字段名称'.repeat(20)};
  const schemaData = {
    type: 'input-table', title: '数据字段', columns: [{name: 'label'}], options: [option],
  };
  for (const wideScreen of [false, true]) {
    ReactDOM.render(React.createElement(EditorComponent, {
      schemaData, jsonData: option, options: {cache: false, wideScreen},
    }), root);
    const trigger = find('.je-input-table-trigger', root);
    const column = trigger.closest('.content-item');
    for (const width of [640, 320, 240]) {
      root.style.width = width + 'px';
      expect(Math.abs(trigger.offsetWidth - column.clientWidth) <= 1, true, '表格选择铺满内容栏');
      expect(root.scrollWidth <= width + 1, true, '窄栏无水平溢出');
      if (width === 640) expect(trigger.offsetWidth > 320, true, '宽栏解除原有宽度上限');
    }
    // 浮层位于宿主之外，展开后应与触发按钮等宽，长表格在浮层内部滚动。
    const panel = await open();
    expect(Math.abs(panel.closest('.je-input-table-popup').offsetWidth - trigger.offsetWidth) <= 1, true, '弹层对齐按钮');
    ReactDOM.unmountComponentAtNode(root);
  }
  root.style.width = '';
}

async function checkMulti(EditorComponent) {
  const options = [{key: 'a', label: '甲', extra: {x: 1}}, {key: 'b', value: 0}, {key: 'c'}, {value: false}];
  const writes = [];
  const props = {
    schemaData: {type: 'input-table', columns: [{name: 'key'}], multiple: true, options, default: [options[0]]},
    options: {cache: false},
    onChange: next => writes.push(next),
  };
  ReactDOM.render(React.createElement(EditorComponent, props), root);
  const trigger = find('.je-input-table-trigger');
  expect(trigger.textContent, '甲', '根多选默认值');
  const panel = await open();
  expect(find('table', panel).getAttribute('aria-multiselectable'), 'true', '多选表格');
  const input = find('input', panel);
  type(input, 'b');
  press(input, 'Enter');
  expect(trigger.getAttribute('aria-expanded'), 'true', '多选保持展开');
  expect(input.value, 'b', '多选保留搜索词');
  same(writes[0], options.slice(0, 2), '按选择顺序保存完整行');
  expect(trigger.textContent, '甲、0', '缺少 label 时显示数值 0');
  type(input, '');
  const rows = panel.querySelectorAll('tbody tr');
  expect(panel.querySelectorAll('tr[aria-selected=true]').length, 2, '搜索后保留两个勾选');
  rows[0].click();
  rows[2].click();
  rows[3].click();
  same(writes[3], options.slice(1), '多选中取消和添加单行');
  expect(trigger.textContent, '0、c、false', '支持 key 和布尔值回显');
  press(input, 'Escape');
  find('.je-input-table-clear').click();
  same(writes[4], [], '多选清空写入空数组');
  ReactDOM.unmountComponentAtNode(root);
  ReactDOM.render(React.createElement(EditorComponent, {...props, jsonData: []}), root);
  expect(find('.je-input-table-trigger').textContent, '请选择', '多选显式清空优先于默认值');
  ReactDOM.unmountComponentAtNode(root);
  ReactDOM.render(React.createElement(EditorComponent, {...props, schemaData: {...props.schemaData, multiple: false}}), root);
  (await open()).querySelectorAll('tbody tr')[1].click();
  same(writes[5], options[1], '根单选只保存候选行自带的字段');
  ReactDOM.unmountComponentAtNode(root);
}

(async () => {
  const field = await design();
  await check(Editor, field);
  await check(BasicEditor, field);
  await checkMulti(Editor);
  await checkMulti(BasicEditor);
  await checkWidth(Editor);
  await checkWidth(BasicEditor);
  document.body.dataset.verified = 'input-table';
})().catch(error => { document.body.dataset.failure = error.message; });
