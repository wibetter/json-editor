import React from 'react';
import ReactDOM from 'react-dom';
import Editor from '@wibetter/json-editor';
import SchemaEditor from '@wibetter/json-schema-editor';
import { checkSwitch } from './consumer-switch';

checkSwitch(Editor);

const data = {
  type: 'object',
  propertyOrder: ['label'],
  properties: { label: { type: 'input', title: 'Label', default: 'demo' } },
};
ReactDOM.render(React.createElement(SchemaEditor, { data }), document.getElementById('root'));
document.querySelector('.anticon-setting').click();
setTimeout(() => {
  if (document.querySelector('.advance-config-model')) {
    ReactDOM.unmountComponentAtNode(document.getElementById('root'));
    if (!document.querySelector('.advance-config-model')) {
      document.body.dataset.verified = 'advanced-panel';
    }
  }
}, 500);
