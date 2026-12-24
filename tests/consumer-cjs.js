import React from 'react';
import ReactDOM from 'react-dom';
import { checkSwitch } from './consumer-switch';
import { waitForControl } from './consumer-wait';

// 浏览器默认按 browser 条件选择 ESM。单独加载真实的 CommonJS 产物，
// 让默认导出互操作错误在渲染时暴露，避免只检查 require() 是否成功。
const Editor = require('@wibetter/json-editor/dist/lib/index.js').default;

/** 验证同步开关的交互、异步编辑器的默认导出和富文本所需的浏览器模块。 */
async function verify() {
  checkSwitch(Editor);
  const root = document.getElementById('root');
  const properties = {
    config: { type: 'json', title: '配置' },
    article: { type: 'text-editor', title: '正文' },
  };
  ReactDOM.render(
    React.createElement(Editor, {
      schemaData: {
        type: 'object',
        properties,
        propertyOrder: Object.keys(properties),
      },
      jsonData: { config: {}, article: '<p>示例正文</p>' },
      options: { cache: false },
    }),
    root,
  );
  const rich = await waitForControl('.text-editor-box', root);
  if (rich.querySelector('.content-item.closed')) {
    rich.querySelector('.element-title').click();
  }
  await waitForControl('.bf-container', root);
  await waitForControl('.ace_editor', root);
  document.body.dataset.verified = 'commonjs';
}

verify().catch((error) => {
  document.body.dataset.failure = error.message;
});
