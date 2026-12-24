import * as React from 'react';
import ReactDOM from 'react-dom';
import IndexDemo from './IndexDemo';
import JSONEditor, {
  clearEditorCache,
} from '@wibetter/json-editor/esm/basic.mjs';
import JSONSchemaEditor from '@wibetter/json-schema-editor/esm/basic.mjs';

ReactDOM.render(
  <IndexDemo
    clearEditorCache={clearEditorCache}
    JSONEditor={JSONEditor}
    JSONSchemaEditor={JSONSchemaEditor}
  />,
  document.getElementById('root'),
);
