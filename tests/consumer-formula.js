import React from 'react';
import ReactDOM from 'react-dom';
import Editor from '@wibetter/json-editor';
import SchemaEditor from '@wibetter/json-schema-editor';

const root = document.getElementById('root');
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const element = (selector) => {
  const found = document.querySelector(selector);
  if (!found) throw Error('未找到 ' + selector);
  return found;
};
const button = (label) => {
  const found = [...document.querySelectorAll('button')].find(
    (item) => item.textContent.replace(/\s/g, '') === label,
  );
  if (!found) throw Error('未找到按钮 ' + label);
  found.click();
};
function expect(actual, expected) {
  if (actual !== expected) throw Error(JSON.stringify({ actual, expected }));
}

/** 从真实 DOM 触发输入事件，使受控输入经过与手动键入相同的 React 更新流程。 */
function type(selector, value) {
  const input = element(selector);
  Object.getOwnPropertyDescriptor(
    Object.getPrototypeOf(input),
    'value',
  ).set.call(input, value);
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

/** 从类型切换开始配置变量及默认值，然后用生成的 Schema 在 JSONEditor 中编辑同一公式。 */
async function check() {
  const variables = [
    {
      label: '人员对象',
      value: 'user',
      children: [{ label: 'ID', value: 'user.id', tag: '数字' }],
    },
  ];
  let schema = {
    type: 'object',
    properties: { formula: { type: 'input', title: '公式' } },
    propertyOrder: ['formula'],
  };
  ReactDOM.render(
    React.createElement(SchemaEditor, {
      data: schema,
      onChange: (value) => {
        schema = value;
      },
    }),
    root,
  );
  element('.ant-select-selector').dispatchEvent(
    new MouseEvent('mousedown', { bubbles: true }),
  );
  type('.ant-select-selection-search-input', 'input-formula');
  expect(document.querySelector('.ant-select-item-group'), null);
  element('.ant-select-item-option[title="公式编辑器"]').click();
  expect(schema.properties.formula.type, 'input-formula');
  expect('category' in schema.properties.formula, false);
  element('.anticon-setting').click();
  const dialog = '.advance-config-model';
  element(dialog + ' .ace_editor').env.editor.setValue(
    JSON.stringify(variables),
  );
  await wait(350); // 等待高级配置内 JSON 控件的去抖提交。
  expect(schema.properties.formula.variables[0].children[0].value, 'user.id');
  element(dialog + ' .je-formula-open').click();
  type('[aria-label="搜索函数"]', 'sum');
  button('SUM');
  element('.je-formula-list button[title="user.id"]').click();
  expect(element('.je-formula-source').value, 'SUM(user.id)');
  button('确认');
  expect(schema.properties.formula.default, 'SUM(user.id)');
  button('保存并关闭');
  ReactDOM.unmountComponentAtNode(root);

  const changes = [];
  ReactDOM.render(
    React.createElement(Editor, {
      schemaData: schema,
      jsonData: { user: { id: 7 } },
      options: { cache: false },
      onChange: (value) => changes.push(value),
    }),
    root,
  );
  expect(
    element('.je-formula-open .je-formula-token').textContent,
    '人员对象.ID',
  );
  element('.je-formula-open').click();
  type('.je-formula-source', 'SUM(1, user.id)');
  button('展开试算');
  type('.je-formula-context', '[]');
  button('运行');
  expect(
    element('.je-formula-trial-result.is-error').textContent,
    '试算失败：上下文必须是 JSON 对象',
  );
  button('收起试算');
  expect(document.querySelector('.je-formula-context'), null);
  button('展开试算');
  button('运行');
  expect(element('.je-formula-body output').textContent, '结果：8');
  type('.je-formula-context', '{"user":{"id":10}}');
  button('运行');
  expect(element('.je-formula-body output').textContent, '结果：11');
  button('取消');
  expect(changes.length, 0);
  element('.je-formula-open').click();
  expect(element('.je-formula-source').value, 'SUM(user.id)');
  type('.je-formula-source', 'SUM(1,');
  button('确认');
  element('.je-formula-error[role="alert"]');
  expect(changes.length, 0);
  type('.je-formula-source', 'SUM(1, user.id)');
  button('确认');
  expect(changes.length, 1);
  expect(changes[0].formula, 'SUM(1, user.id)');
  expect(changes[0].user.id, 7);
  ReactDOM.unmountComponentAtNode(root);

  // 直接挂载标量根字段也应回传字符串，同时验证实例级变量、已有值、只读和必填。
  const mountRoot = (readOnly) =>
    ReactDOM.render(
      React.createElement(Editor, {
        schemaData: {
          type: 'input-formula',
          title: '公式',
          isRequired: true,
          readOnly,
        },
        jsonData: 'user.id',
        options: { cache: false, formulaVariables: variables },
        onChange: (value) => changes.push(value),
      }),
      root,
    );
  mountRoot(true);
  expect(element('.je-formula-open').disabled, true);
  expect(element('.je-formula-value').textContent, '人员对象.ID');
  mountRoot(false);
  element('.je-formula-open').click();
  type('.je-formula-source', '');
  button('确认');
  expect(element('.je-formula-error[role="alert"]').textContent, '请输入公式');
  type('[aria-label="搜索变量"]', 'user.id');
  element('.je-formula-list button[title="user.id"]').click();
  expect(element('.je-formula-source').value, 'user.id');
  type('.je-formula-source', 'SUM(2, user.id)');
  button('确认');
  expect(changes[1], 'SUM(2, user.id)');
  ReactDOM.unmountComponentAtNode(root);
  document.body.dataset.verified = 'formula-editor';
}
check().catch((error) => {
  document.body.dataset.error = error.message;
});
