import React from 'react';
import ReactDOM from 'react-dom';

const root = document.getElementById('root');
const wait = () => new Promise((resolve) => setTimeout(resolve, 40));
function check(condition, message) {
  if (!condition) throw new Error(message);
}
function Picker({ jsonStore, keyRoute }) {
  const value = jsonStore.readField(keyRoute);
  return React.createElement(
    'button',
    {
      className: 'picker',
      onClick: () =>
        jsonStore.updateFormValueData(keyRoute, {
          ...value,
          count: value.count + 1,
        }),
    },
    keyRoute + '=' + value.count,
  );
}

// 导入前预注册，同时覆盖直接组件和描述对象。
window.JSONEditorCustomRenderers = {
  PreDirect: Picker,
  PreConfig: { component: Picker },
};
const full = require('@wibetter/json-editor');
const basic = require('@wibetter/json-editor/esm/basic.mjs');

async function verify(editor, designer) {
  const {
    registerRenderer,
    unRegisterRenderer,
    AddJSONCustomRenderer,
    getJSONCustomRenderer,
  } = editor;
  const { registerSchema, schemaRegistry } = designer;
  const config = Object.freeze({ type: 'MyPicker', component: Picker });
  registerRenderer(config);
  check(!registerRenderer({type:' MyPicker ',component:Picker}), '带空格的重复注册');
  check(
    !registerRenderer({ type: 'MYPICKER', component: () => null }),
    '同名覆盖',
  );
  const descriptor = {
    type: 'MyPicker',
    label: '自定义选择器',
    isContainer: false,
    defaultSchema: { type: 'MyPicker' },
    propsSchema: designer.buildPropsSchema(),
  };
  registerSchema(descriptor);
  registerSchema({ ...descriptor, type: 'mypicker', label: '重名' });
  check(
    schemaRegistry.get('MYPICKER') === descriptor &&
      schemaRegistry.getDefaultSchema('mypicker') === descriptor.defaultSchema,
    '设计器查找或去重',
  );
  const properties = {
    first: { type: 'MyPicker' },
    second: { type: 'mypicker' },
    pre: { type: 'predirect' },
    config: { type: 'PRECONFIG' },
    dynamic: { type: 'input', typeOn: "'LatePicker'", default: '' },
    missing: { type: 'MissingPlugin', default: '' },
  };
  const keys = Object.keys(properties);
  const jsonData = Object.fromEntries(
    keys.map((key) => [key, { count: 1, extra: [true] }]),
  );
  const changes = [];
  const mount = () =>
    ReactDOM.render(
      React.createElement(editor.default, {
        schemaData: { type: 'object', properties, propertyOrder: keys },
        jsonData,
        options: { cache: false },
        onChange: (value) => changes.push(value),
      }),
      root,
    );
  const errors = () =>
    [...root.querySelectorAll('.RuntimeError')]
      .map((node) => node.textContent)
      .join(' ');
  const pickers = () =>
    [...root.querySelectorAll('.picker')].map((node) => node.textContent);
  mount();
  await wait();
  check(
    pickers().join() === 'first=1,second=1,pre=1,config=1',
    '混合大小写及预注册',
  );
  check(
    !root.querySelector('input') &&
      errors().includes('MissingPlugin') &&
      errors().includes('missing') &&
      errors().includes('LatePicker'),
    '缺失插件提示',
  );
  check(!changes.length, '挂载时写入');
  root.querySelector('.picker').click();
  await wait();
  check(
    changes.length === 1 &&
      changes[0].first.count === 2 &&
      JSON.stringify(changes[0].missing) === JSON.stringify(jsonData.missing),
    '编辑兄弟字段时丢失对象值',
  );

  for (const entry of [Picker, { component: Picker }]) {
    AddJSONCustomRenderer('latePicker', entry);
    check(getJSONCustomRenderer('LATEPICKER') === Picker, '全局查找');
    window.postMessage(
      {
        type: 'json-editor-renderer-register-event',
        jsonRenderer: { type: 'LatePicker' },
      },
      '*',
    );
    await wait();
    check(pickers().includes('dynamic=1'), '动态注册');
    unRegisterRenderer('LATEpicker');
    await wait();
    check(
      !getJSONCustomRenderer('latePicker') && errors().includes('LatePicker'),
      '全局注销',
    );
  }
  unRegisterRenderer(config);
  await wait();
  check(
    errors().includes('MyPicker') && !root.querySelector('input'),
    '表单注销',
  );
  registerRenderer(config);
  await wait();
  check(pickers().includes('first=2') && changes.length === 1, '重新注册丢值');
  ReactDOM.unmountComponentAtNode(root);
  mount();
  await wait();
  check(pickers().includes('first=1'), '重新挂载');
  ReactDOM.unmountComponentAtNode(root);
  unRegisterRenderer(' MyPICKER ');
  check(registerRenderer(config), '带空格注销后重新注册');
  unRegisterRenderer('mypicker');
  AddJSONCustomRenderer('MyPicker', Picker);
  window.postMessage(
    {
      type: 'json-editor-renderer-register-event',
      jsonRenderer: { type: 'MyPicker' },
    },
    '*',
  );
  await wait();
  check(registerRenderer(config), '最后一个实例卸载后仍在监听消息');
  unRegisterRenderer('MyPicker');

  ReactDOM.render(
    React.createElement(designer.default, {
      data: {
        type: 'object',
        properties: { choice: { type: 'MYPICKER', title: '选择' } },
        propertyOrder: ['choice'],
      },
    }),
    root,
  );
  await wait();
  check(root.textContent.includes(descriptor.label), '设计器类型回显');
  check(
    schemaRegistry.unregister('MYPICKER') && !schemaRegistry.has('MyPicker'),
    '设计器注销',
  );
  registerSchema(descriptor);
  check(schemaRegistry.has('mypicker'), '设计器重新注册');
  ReactDOM.unmountComponentAtNode(root);
}

(async () => {
  // 历史入口与包根入口应解析到同一实例，不能重复注册预置控件和业务插件。
  const designer = require('@wibetter/json-schema-editor');
  check(full.default === basic.default && full.registerRenderer === basic.registerRenderer, 'JSONEditor 注册中心重复');
  check(full.default === require('@wibetter/json-editor/lib/index').default, '旧 lib 入口未转发');
  check(designer.schemaRegistry === require('@wibetter/json-schema-editor/esm/basic.mjs').schemaRegistry, '设计器注册中心重复');
  await verify(full, designer);
  document.body.dataset.verified = 'renderers';
})().catch((error) => {
  document.body.dataset.error = error.message;
});
