import React from 'react';
import ReactDOM from 'react-dom';
import SchemaEditor from '@wibetter/json-schema-editor';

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
