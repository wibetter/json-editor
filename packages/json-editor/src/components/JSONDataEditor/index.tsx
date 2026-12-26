/*
 * 组织编辑器的根视图，将外部 Schema、数据、选项和变更回调同步到 Store。
 * 按配置展示折叠分组、标签页、普通表单或 JSON 源码，卸载时刷新待写入的缓存。
 */

import * as React from 'react';
import { observer } from 'mobx-react';
import { Collapse, Tabs } from 'antd';
import MappingRender from '$core/MappingRender'; // 普通模式
// import MappingRender from '$core/MappingRenderV2'; // 按需加载模式
import { protectedTree } from '$utils/readOnly';
import JsonView from '$components/JsonView/lazy';
import FieldRoot from '$components/FieldRoot';
import { buildStyle } from '$utils/index';
import {
  fieldSegment,
  isEmptySchema,
  isStructuredSchema,
  json2schema,
  nameToKeyRoute,
  getExpectType,
} from '@wibetter/json-utils';
import { SchemaStore, JSONSchema } from '$types/index';
import type JSONEditorStore from '$store/JSONEditorStore';
import isEqual from 'lodash/isEqual';
import { releaseEditorCache } from '$utils/webCache';
import EditorThemeProvider from '../../../../../shared/EditorTheme';
import './index.scss';

interface JSONEditorProps {
  /** 接收表单或源码视图提交的完整 JSON 数据。 */
  onChange?: (data: any) => void;
  schemaData?: any;
  jsonData?: any;
  options?: {
    viewStyle?: string;
    wideScreen?: any;
    jsonView?: any;
    jsonViewReadOnly?: boolean;
    // 标签栏位置，默认居中。viewStyle 设置成 tabs 时有效
    tabPosition?: any; // 'top' | 'bottom' | 'left' | 'right' | 'center'
    tabType?: any; // 'line' | 'card' | 'editable-card' | 'floating'
    [key: string]: any;
  };
  schemaStore: SchemaStore;
  jsonStore: JSONEditorStore;
  [key: string]: any;
}

interface JSONDataEditorState {
  // viewStyle: 'fold' | 'tabs';
}

/** 分组模式的根对象不经过 Object 渲染器，沿用同样的外层和内容区样式。 */
function GroupLayout({
  schema,
  children,
}: React.PropsWithChildren<{ schema: JSONSchema }>) {
  return (
    <FieldRoot schema={schema}>
      <div className="content-item" style={buildStyle(schema.contentStyle)}>
        {children}
      </div>
    </FieldRoot>
  );
}

class JSONDataEditor extends React.PureComponent<
  JSONEditorProps,
  JSONDataEditorState
> {
  private readonly cacheKey?: string;

  /** 按传入的 Schema 初始化表单，只有数据时先推断结构，再设置实例选项、回调和缓存标识。 */
  constructor(props: JSONEditorProps) {
    super(props);

    const { initJSONSchemaData, setPageScreen } = this.props.schemaStore || {};
    const { initJSONData, initOnChange, setOptions, initEditorKey } =
      this.props.jsonStore || {};

    // 根据props.schemaData对jsonSchema进行初始化
    if (props.schemaData) {
      initJSONSchemaData(props.schemaData);
      // 根据props.jsonData对jsonData进行初始化
      initJSONData(props.jsonData);
    } else if (props.jsonData !== undefined) {
      // schemaData为空，jsonData不为空时，尝试通过jsonData转jsonSchema
      const jsonSchema = json2schema(props.jsonData); // 通过json转换schema
      initJSONSchemaData(jsonSchema);
      // 根据props.jsonData对jsonData进行初始化
      initJSONData(props.jsonData);
    }
    // 读取宽屏和小屏的配置
    if (props.options?.wideScreen) {
      setPageScreen(props.options.wideScreen);
    }
    // 记录onChange事件
    if (props.onChange) {
      initOnChange(props.onChange);
    }
    // 配置类数据
    if (props.options) {
      setOptions(props.options);
    }
    // 初始化editorKey
    initEditorKey(props.editorKey);
    this.cacheKey = props.jsonStore.editorKey;
  }

  /** 仅同步自己的缓存。匿名实例的键无法复用，卸载时一并清理。 */
  componentWillUnmount() {
    if (this.cacheKey) releaseEditorCache(this.cacheKey, !this.props.editorKey);
  }

  /** 识别标签页和折叠分组，未指定或无法识别时采用折叠布局。 */
  catchViewStyle = (viewStyle?: string) => {
    switch (viewStyle) {
      case 'fold':
        return 'fold';
      case 'tabs':
        return 'tabs';
      default:
        return 'fold';
    }
  };

  /**
   * 同步受控数据、Schema、回调与展示配置。Schema 和数据在同一轮变化时用同一份入参重新生成结构。
   */
  componentDidUpdate(previous: JSONEditorProps) {
    const { schemaStore, jsonStore, onChange, schemaData, jsonData, options } =
      this.props;
    if (onChange !== previous.onChange) jsonStore.initOnChange(onChange);

    const dataChanged = jsonData !== previous.jsonData;
    let schemaChanged = !isEqual(schemaData, previous.schemaData);
    let schema = schemaData;
    if (!schema && jsonData !== undefined && (dataChanged || schemaChanged)) {
      schema = json2schema(jsonData);
      schemaChanged = schemaChanged || !isEqual(schema, schemaStore.jsonSchema);
    }
    if (schemaChanged) {
      if (dataChanged) schemaStore.JSONSchemaChange(schema, jsonData);
      else schemaStore.JSONSchemaChange(schema);
    } else if (dataChanged) {
      jsonStore.initJSONData(jsonData);
    }
    if (options?.wideScreen !== previous.options?.wideScreen)
      schemaStore.setPageScreen(options?.wideScreen);
    if (!isEqual(options, previous.options)) jsonStore.setOptions(options);
  }

  /** 一级对象的标题由折叠栏或标签页承载，内容区内没有重复的字段标题。 */
  renderHeader = ({ type, title, titleStyle }: JSONSchema) => {
    const labels: Record<string, string> = {
      func: '功能设置',
      style: '样式设置',
      data: '数据设置',
    };
    const label = title || labels[type] || '属性设置';
    if (!titleStyle) return label;
    return (
      <FieldRoot as="span" schema={{ style: titleStyle }}>
        <span className="title-text">{label}</span>
      </FieldRoot>
    );
  };

  /** 根据根节点结构和视图配置选择分组表单、普通字段或源码，并为内容提供实例主题。 */
  render() {
    const { jsonData, schemaData } = this.props;
    const { schemaStore, jsonStore, options = {} } = this.props;
    const {
      jsonView,
      jsonViewReadOnly,
      tabPosition,
      tabType,
      viewStyle: optViewStyle,
    } = options;
    const { jsonSchema } = schemaStore || {};
    const { jsonChange } = jsonStore || {};
    const viewStyle = this.catchViewStyle(optViewStyle);
    const floating = tabType === 'floating';
    const rootRoute = nameToKeyRoute(jsonSchema?.name);
    const rootKind = rootRoute
      ? 'object'
      : jsonSchema?.type === 'json'
        ? jsonSchema.jsonKind
        : ['select', 'radio', 'checkboxes', 'input-table'].includes(
              jsonSchema?.type,
            )
          ? undefined
          : getExpectType(jsonSchema?.type);
    const isEmpty = isEmptySchema(jsonSchema); // 判断是否是空的schema
    const isStructured = isStructuredSchema(jsonSchema); // 判断是否是结构化的schema数据
    // 分组视图跳过根对象渲染器，需从根对象绑定的位置继续拼接子字段。
    const groupRoute = (key: string) =>
      rootRoute ? `${rootRoute}-${fieldSegment(key)}` : fieldSegment(key);
    // 折叠面板和标签页共享同一组字段，跳过空分组时保留原 Schema 的下标。
    const groups =
      !isEmpty && isStructured && !jsonView
        ? jsonSchema.propertyOrder.flatMap((key: string, index: number) => {
            const field = jsonSchema.properties[key];
            if (!field.propertyOrder?.length) return [];
            return [
              {
                key,
                label: this.renderHeader(field),
                children: MappingRender({
                  parentType: field.type,
                  jsonKey: key,
                  indexRoute: String(index),
                  keyRoute: groupRoute(key),
                  nodeKey: `${field.type}-${key}`,
                  targetJsonSchema: field,
                  wrapWithPanel: false,
                  schemaStore,
                  jsonStore,
                }),
                ...(viewStyle === 'tabs' && {
                  closable: false,
                  className: 'tabs-schema-item',
                }),
              },
            ];
          })
        : [];
    const tabPlacement =
      tabPosition === 'left'
        ? 'start'
        : tabPosition === 'right'
          ? 'end'
          : tabPosition === 'bottom'
            ? 'bottom'
            : 'top';
    return (
      <EditorThemeProvider
        messageStore={jsonStore}
        theme={options.theme}
        darkMode={options.darkMode}
      >
        {isEmpty && (
          <p className="json-editor-empty">当前jsonSchema没有数据内容</p>
        )}
        {!isEmpty && !jsonView && (
          <>
            {/* 作为结构性schema进行渲染 */}
            {isStructured && (
              <GroupLayout schema={jsonSchema}>
                {viewStyle === 'fold' && (
                  <Collapse
                    defaultActiveKey={jsonSchema.propertyOrder}
                    expandIconPlacement="end"
                    bordered={false}
                    items={groups}
                  />
                )}
                {viewStyle === 'tabs' && (
                  <Tabs
                    className={
                      floating
                        ? 'tabs-schema-box je-floating-tabs'
                        : 'tabs-schema-box'
                    }
                    centered
                    hideAdd
                    tabPlacement={tabPlacement}
                    type={floating ? 'line' : (tabType ?? 'line')}
                    items={groups}
                  />
                )}
              </GroupLayout>
            )}
            {/* 作为普通schema数据进行渲染 */}
            {!isStructured && (
              <>
                {MappingRender({
                  parentType: '',
                  jsonKey: '',
                  indexRoute: '',
                  keyRoute: '',
                  nodeKey: '',
                  targetJsonSchema: jsonSchema,
                  schemaStore,
                  jsonStore,
                })}
              </>
            )}
          </>
        )}
        {!isEmpty && jsonView && (
          <JsonView
            root
            kind={
              ['object', 'array', 'boolean', 'number', 'string'].includes(
                rootKind,
              )
                ? rootKind
                : undefined
            }
            // key={`${lastUpdateTime}-${jsonLastUpdateTime}-jsonView`}
            jsonData={jsonStore?.JSONEditorObj}
            readOnly={protectedTree(jsonSchema) || (jsonViewReadOnly ?? true)}
            onChange={(value) => {
              // 同文档切换视图时仍可提交，换文档或加锁后忽略旧视图的卸载回调。
              if (
                this.props.jsonData === jsonData &&
                isEqual(this.props.schemaData, schemaData) &&
                this.props.options?.jsonViewReadOnly !== true
              )
                jsonChange(value);
            }}
            maxLines={30}
          />
        )}
      </EditorThemeProvider>
    );
  }
}

export default observer(JSONDataEditor);
