import * as React from 'react';
import { createRoot } from 'react-dom/client';
import IndexDemo from './IndexDemo';
import JSONEditor, {
  clearEditorCache,
} from '@wibetter/json-editor';
import JSONSchemaEditor from '@wibetter/json-schema-editor';

createRoot(document.getElementById('root')).render(
  <IndexDemo
    clearEditorCache={clearEditorCache}
    JSONEditor={JSONEditor}
    JSONSchemaEditor={JSONSchemaEditor}
  />,
);
