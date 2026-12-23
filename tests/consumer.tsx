import * as React from 'react';
import Editor, { registerEventAction, JSONEditorProps, setBrandColor, setPrimaryButtonColor, registerRenderer, WidgetConfig, ComponentEvents, EventComponent, EventActionOption, EventActionField, EventPanelOptions } from '@wibetter/json-editor';
import SchemaEditor, { JSONSchemaEditorProps, SchemaDescriptor, registerSchema } from '@wibetter/json-schema-editor';
import { getJsonDataByKeyRoute } from '@wibetter/json-utils';
const jsonProps: JSONEditorProps = {jsonData:{name:'demo'}, options: {darkMode: true, tabType: 'floating', theme: {brandColor:'#639',primaryButtonColor:'#fff'}}};
setBrandColor('#639');
setPrimaryButtonColor(null);
const schemaProps: JSONSchemaEditorProps = {data: {}, darkMode: true, theme: "#639", options: {theme: {brandColor: "#639"}}};
const widget: WidgetConfig = {type:'custom', component:() => null};
registerRenderer(widget);
declare const descriptor: SchemaDescriptor;
registerSchema(descriptor);
getJsonDataByKeyRoute('name',jsonProps.jsonData);
const form = <><Editor {...jsonProps}/><SchemaEditor {...schemaProps}/></>;
import BasicEditor from '@wibetter/json-editor/esm/basic.mjs';
import BasicSchemaEditor from '@wibetter/json-schema-editor/esm/basic.mjs';
const basicForm = <><BasicEditor {...jsonProps}/><BasicSchemaEditor {...schemaProps}/></>;

// 事件目录使用实例选项，根事件字段直接接收 jsonData 中的规则。
const eventComponents: EventComponent[] = [{ id: 'sales', label: '销售图', actions: ['reload'] }];
const fields: EventActionField[] = [{ name: 'active', label: '开启高亮', type: 'boolean', default: true }];
const eventActions: EventActionOption[] = [{ type: 'highlight', label: '高亮', target: true, fields }];
const rules: ComponentEvents = { click: { actions: [{ actionType: 'reload', componentId: 'sales' }] } };
const eventProps: JSONEditorProps = { jsonData: rules, options: {
  components: eventComponents, cmpActions: eventActions,
  events: [{eventName: 'click', eventLabel: '点击'}], variables: [{label: '地区', value: 'context.region'}],
} };
const eventField = <Editor {...eventProps} schemaData={{type:'event-action'}} />;
// @ts-expect-error 事件面板选项不提供默认规则。
const invalidDefault: EventPanelOptions = { default: rules };
// @ts-expect-error 事件面板选项不提供只读开关。
const invalidReadOnly: EventPanelOptions = { readOnly: true };
const removeAction: () => void = registerEventAction({ type: 'log', label: '写日志', fields });
removeAction();
BasicEditor.registerEventAction({ type: 'log', label: '写日志' })();
// @ts-expect-error 组件特性动作须包含 type 和 label。
const invalidEvent: JSONEditorProps = { options: {cmpActions: [{type:'sample'}]} };

// @ts-expect-error 设计器通过 registerSchema 注册类型。
const oldTypes: JSONSchemaEditorProps = { typeList: [] };
// @ts-expect-error 目标组件只用 components。
const oldComponents: EventPanelOptions = { eventComponents: [] };
// @ts-expect-error 动作目录只用 cmpActions。
const oldActions: EventPanelOptions = { eventActions: [] };
// @ts-expect-error actions 仅用于事件规则或组件能力。
const oldCatalog: EventPanelOptions = { actions: [] };
// @ts-expect-error 工具包已移除旧的元数据接口。
import { metaElemAnalyzer } from '@wibetter/json-utils';
// @ts-expect-error 模板清单使用 TypeDataList。
import { schemaMetaList } from '@wibetter/json-utils';

import {json2schema, schema2json} from '@wibetter/json-utils';
const inferredSchema = json2schema({title:'demo',settings:{enabled:true}});
inferredSchema.properties.title.title = '标题';
const model = schema2json(inferredSchema);
const savedTitle: string | undefined = model.title;
const enabled: boolean = model.settings.enabled;
// @ts-expect-error 未声明的字段不应静默推断为 any
model.missing;
const amount: number | undefined = schema2json(json2schema(1));
const list = schema2json({type:'array',items:{type:'boolean'}} as const);
const flags: boolean[] = list;
const extended: unknown = schema2json({type:'custom-widget'}, {id:1});
// @ts-expect-error Schema 仍需 type
schema2json({});
