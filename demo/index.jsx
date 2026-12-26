import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { App } from 'antd';
import IndexDemo from './IndexDemo';
import JSONEditor, { clearEditorCache } from '@wibetter/json-editor';
import JSONSchemaEditor from '@wibetter/json-schema-editor';

function Demo() {
  const { message, modal } = App.useApp();
  return (
    <IndexDemo
      message={message}
      modal={modal}
      clearEditorCache={clearEditorCache}
      JSONEditor={JSONEditor}
      JSONSchemaEditor={JSONSchemaEditor}
    />
  );
}

createRoot(document.getElementById('root')).render(
  <App component={false}>
    <Demo />
  </App>,
);
