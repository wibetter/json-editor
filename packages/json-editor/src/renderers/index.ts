import './base';
import { registerRenderer } from '$core/factory';
import TextEditor from './TextEditor';
import ColorFormV3 from './ColorFormV3';
import JsonForm from './JsonForm';
import CodeAreaForm from './CodeAreaForm';
import HtmlAreaForm from './HtmlAreaForm';

registerRenderer({ type: 'text-editor', component: TextEditor });
registerRenderer({ type: 'color', component: ColorFormV3 });
registerRenderer({ type: 'json', component: JsonForm });
registerRenderer({ type: 'codearea', component: CodeAreaForm });
registerRenderer({ type: 'htmlarea', component: HtmlAreaForm });
