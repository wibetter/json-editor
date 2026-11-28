import * as React from 'react';
import ReactDOM from 'react-dom';
import IndexDemo from './IndexDemo';
import JSONEditor from '@wibetter/json-editor/esm/basic.mjs';
import JSONSchemaEditor from '@wibetter/json-schema-editor/esm/basic.mjs';

ReactDOM.render(<IndexDemo JSONEditor={JSONEditor} JSONSchemaEditor={JSONSchemaEditor} />, document.getElementById('root'));
