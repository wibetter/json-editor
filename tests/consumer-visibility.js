import { waitForControl } from './consumer-wait';
import React from 'react';
import ReactDOM from 'react-dom';
import SchemaEditor, { schemaRegistry } from '@wibetter/json-schema-editor';
import Editor from '@wibetter/json-editor';

const root = document.getElementById('root');
const wait = (ms = 50) => new Promise((resolve) => setTimeout(resolve, ms));
const element = (selector) => {
  const node = document.querySelector(selector);
  if (!node) throw Error('未找到 ' + selector);
  return node;
};
function expect(actual, expected) {
  if (JSON.stringify(actual) !== JSON.stringify(expected))
    throw Error(JSON.stringify({ actual, expected }));
}
function type(selector, value) {
  const node = element(selector);
  Object.getOwnPropertyDescriptor(Object.getPrototypeOf(node), 'value').set.call(node, value);
  node.dispatchEvent(new Event('input', { bubbles: true }));
}
function button(label) {
  const node = [...document.querySelectorAll('button')].find(
    (item) => item.textContent.replace(/\s/g, '') === label,
  );
  if (!node) throw Error('未找到按钮 ' + label);
  node.click();
}
// 只有插入变量的按钮用 title 保存变量路径，旁边的“查看值”按钮不属于变量目录。
const catalog = () => [...document.querySelectorAll('.je-formula-panel:last-child .je-formula-list button[title]')]
  .map((node) => [node.title, node.querySelector('small')?.textContent]);
async function openVisibility() {
  // 高级配置可能分页；在相同面板中定位显隐配置，不依赖某个数据类型的字段数量。
  for (const page of document.querySelectorAll('.advance-config-model .ant-pagination-item')) {
    if (document.querySelector('.advance-config-model [aria-busy=true]')) await waitForControl('.advance-config-model .je-formula-open');
    if (document.querySelector('[aria-label="编辑公式：显隐表达式"]')) break;
    page.click();
  }
  (await waitForControl('[aria-label="编辑公式：显隐表达式"]')).click();
}

/** 覆盖公共类型注册、真实高级配置弹窗、节点范围隔离以及最终 JSONEditor 显隐联动。 */
async function check() {
  for (const descriptor of schemaRegistry.getAll()) {
    expect(descriptor.propsSchema.properties.onShow.type, 'input-formula');
  }
  let schema = {
    type: 'object', lastUpdateTime: 1,
    propertyOrder: ['enabled', 'rows', 'formula'],
    properties: {
      enabled: { type: 'boolean', title: '全局开关' },
      rows: { type: 'array', title: '明细', items: {
        type: 'object', propertyOrder: ['enabled', 'total'],
        properties: {
          enabled: { type: 'boolean', title: '行内开关' },
          total: { type: 'number', title: '总价', onShow: 'false' },
        },
      } },
      formula: {
        type: 'input-formula', title: '公式',
        variables: [{ label: '自定义变量', value: 'custom' }],
      },
    },
  };
  const mount = () => ReactDOM.render(React.createElement(SchemaEditor, {
    data: schema, onChange: (value) => { schema = value; },
  }), root);
  mount();
  element('[id="array-rows-items"]').closest('.ant-tree-treenode').querySelector('.ant-tree-switcher').click();
  await wait();
  element('[id="array-rows-items-number-total"] .anticon-setting').click();
  await openVisibility();
  expect(element('.je-formula-source').value, 'false');
  expect(catalog(), [['enabled', schemaRegistry.get('boolean').label], ['total', 'self']]);
  expect(element('.je-formula-list button[title="enabled"]').textContent.includes('行内开关'), true);
  type('.je-formula-source', '');
  element('.je-formula-list button[title="enabled"]').click();
  type('.je-formula-source', 'enabled && total > 0');
  button('展开试算');
  type('.je-formula-context', '{"enabled":true,"total":20}');
  button('运行');
  expect(element('.je-formula-trial-result').textContent, '结果：true');
  button('确认');
  expect(schema.properties.rows.items.properties.total.onShow, 'enabled && total > 0');
  expect('variables' in schema.properties.rows.items.properties.total, false);
  // 外部更新 Schema 后再次配置该字段，目录应使用最新的兄弟节点标题。
  schema = JSON.parse(JSON.stringify(schema));
  schema.properties.rows.items.properties.enabled.title = '新行内开关';
  mount();
  if (!document.querySelector('.advance-config-model'))
    element('[id="array-rows-items-number-total"] .anticon-setting').click();
  await openVisibility();
  expect(element('.je-formula-list button[title="enabled"]').textContent.includes('新行内开关'), true);
  button('取消');
  button('保存并关闭');
  await wait();

  // 公式类型拥有两个公式入口：默认公式用自定义目录，显隐公式用同层字段目录。
  element('[id="input-formula-formula"] .anticon-setting').click();
  element('[aria-label="编辑公式：默认公式"]').click();
  expect(catalog().map(([value]) => value), ['custom']);
  button('取消');
  await openVisibility();
  expect(catalog().map(([value]) => value), ['enabled', 'rows', 'formula']);
  expect(element('.je-formula-list button[title="formula"] small').textContent, 'self');
  button('取消');
  button('保存并关闭');
  await wait();
  expect(schemaRegistry.get('number').propsSchema.properties.onShow.variables, undefined);
  ReactDOM.unmountComponentAtNode(root);

  // 保存结果在数组每一行分别求值，父级开关优先于根部同名开关。
  ReactDOM.render(React.createElement(Editor, {
    schemaData: schema,
    jsonData: { enabled: false, rows: [{ enabled: true, total: 20 }, { enabled: false, total: 30 }] },
    options: { cache: false },
  }), root);
  expect(root.querySelectorAll('.ant-input-number-input').length, 1);
  ReactDOM.unmountComponentAtNode(root);

  // 无父节点的根公式不能继承其默认公式的自定义变量；表达式 false 仍可查看和清空。
  schema = { type: 'input-formula', title: '根公式', onShow: 'false',
    variables: [{ label: '自定义变量', value: 'custom' }] };
  mount();
  element('.anticon-setting').click();
  await openVisibility();
  expect(catalog(), []);
  expect(element('.je-formula-source').value, 'false');
  type('.je-formula-source', '');
  button('确认');
  expect(schema.onShow, '');
  expect(schema.variables[0].value, 'custom');
  ReactDOM.unmountComponentAtNode(root);
  document.body.dataset.verified = 'visibility-formula';
}
check().catch((error) => { document.body.dataset.error = error.stack; });
