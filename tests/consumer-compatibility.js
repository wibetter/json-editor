import React from 'react';
import ReactDOM from 'react-dom';
import Editor from '@wibetter/json-editor';
import BasicEditor from '@wibetter/json-editor/esm/basic.mjs';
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

async function check(EditorComponent, Designer) {
  const properties = {
    day: { type: 'date' },
    at: { type: 'date-time' },
    clock: { type: 'time' },
    range: { type: 'date-range' },
    body: { type: 'text-editor' },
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
  mount({
    ...values,
    day: '2025-02-29',
    at: '2027-03-01 16:42:00',
    clock: '18:20:45',
    range: {},
  });
  await wait();
  verify(dates() === '|2027-03-01 16:42|18:20:45||', '外部更新 ' + dates());
  const clear = container.querySelector('.ant-picker .ant-picker-clear');
  verify(clear, '缺少清空按钮');
  clear.dispatchEvent(new MouseEvent('mousedown', { bubbles: true }));
  clear.click();
  await wait();
  verify(saved?.at === '', '日期时间清空');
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
  await check(Editor, SchemaEditor);
  await check(BasicEditor, BasicSchemaEditor);
  if (root) root.unmount();
  document.body.dataset.verified = 'compatibility';
})().catch((error) => {
  document.body.dataset.error = error.message;
});
