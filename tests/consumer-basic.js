import React from 'react';
import ReactDOM from 'react-dom';
import Editor from '@wibetter/json-editor/esm/basic.mjs';

const root = document.getElementById('root');
function mount(types) {
  const properties = Object.fromEntries(types.map((type) => [type, { type, title: type }]));
  ReactDOM.render(React.createElement(Editor, {
    key: types.join('-'),
    schemaData: { type: 'object', properties, propertyOrder: types },
    jsonData: Object.fromEntries(types.map(type => [type, type === 'json' ? {} : ''])),
  }), root);
}
mount(['input']);
if (root.querySelector('input')) {
  mount(['json', 'text-editor', 'color']);
  const check = () => {
    const richText = root.querySelector('.text-editor-box');
    if (richText?.querySelector('.content-item.closed')) {
      richText.querySelector('.element-title').click();
    }
    if (root.querySelector('.ace_editor') && root.querySelector('.bf-container') && root.querySelector('.color-btn')) {
      observer.disconnect();
      document.body.dataset.verified = 'lazy-controls';
    }
  };
  const observer = new MutationObserver(check);
  observer.observe(root, { childList: true, subtree: true });
  check();
}
