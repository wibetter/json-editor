import * as React from 'react';
import Editor, { JSONEditorProps, setBrandColor, setPrimaryButtonColor, registerRenderer, WidgetConfig, ComponentEvents, EventComponent, EventActionOption, EventActionField } from '@wibetter/json-editor';
import SchemaEditor, { JSONSchemaEditorProps, SchemaDescriptor, registerSchema } from '@wibetter/json-schema-editor';
import { getJsonDataByKeyRoute } from '@wibetter/json-utils';
const jsonProps: JSONEditorProps = {jsonData:{name:'demo'}, options: {theme: {brandColor:'#639',primaryButtonColor:'#fff'}}};
setBrandColor('#639');
setPrimaryButtonColor(null);
const schemaProps: JSONSchemaEditorProps = {data: {}};
const widget: WidgetConfig = {type:'custom', component:() => null};
registerRenderer(widget);
declare const descriptor: SchemaDescriptor;
registerSchema(descriptor);
getJsonDataByKeyRoute('name',jsonProps.jsonData);
const form = <><Editor {...jsonProps}/><SchemaEditor {...schemaProps}/></>;
import BasicEditor from '@wibetter/json-editor/esm/basic.mjs';
import BasicSchemaEditor from '@wibetter/json-schema-editor/esm/basic.mjs';
const basicForm = <><BasicEditor {...jsonProps}/><BasicSchemaEditor {...schemaProps}/></>;

// 检查发布声明支持配置目录和事件字段的初始值。
const eventComponents: EventComponent[] = [{ id: 'sales', label: '销售图', actions: ['reload'] }];
const fields: EventActionField[] = [{ name: 'active', label: '开启高亮', type: 'boolean', default: true }];
const eventActions: EventActionOption[] = [{ type: 'highlight', label: '高亮', target: true, fields }];
const eventProps: JSONEditorProps = { options: { eventComponents, eventActions } };
const rules: ComponentEvents = { click: { actions: [{ actionType: 'reload', componentId: 'sales' }] } };
const eventField = <Editor {...eventProps} schemaData={{ type: 'event-action', default: rules }} jsonData={rules} />;
