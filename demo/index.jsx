import * as React from 'react';
import ReactDOM from 'react-dom';
import IndexDemo from './IndexDemo';
import JSONEditor, { clearEditorCache } from '@wibetter/json-editor/lib/index';
import '@wibetter/json-editor/lib/index.css';
import JSONSchemaEditor from '@wibetter/json-schema-editor/lib/index';
import '@wibetter/json-schema-editor/lib/index.css';

ReactDOM.render(
  <IndexDemo
    clearEditorCache={clearEditorCache}
    JSONEditor={JSONEditor}
    JSONSchemaEditor={JSONSchemaEditor}
  />,
  document.getElementById('root'),
);
