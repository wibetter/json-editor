/*
 * 组织编辑器的根视图，将外部 Schema、数据、选项和变更回调同步到 Store。
 * 按配置展示折叠分组、标签页、普通表单或 JSON 源码，卸载时刷新待写入的缓存。
 */

import * as React from 'react';
import { inject, observer } from 'mobx-react';
import { Collapse, Tabs } from 'antd';
// import type { TabPosition, TabType } from 'antd';
const { Panel } = Collapse;
const { TabPane } = Tabs;
import MappingRender from '$core/MappingRender'; // 普通模式
// import MappingRender from '$core/MappingRenderV2'; // 按需加载模式
import JsonView from '$components/JsonView/index';
import {
  isEmptySchema,
  isStructuredSchema,
  json2schema,
} from '@wibetter/json-utils';
import {
  StoresInterface,
  BaseRendererProps,
  SchemaStore,
  JSONStore,
} from '$types/index';
import isEqual from 'lodash/isEqual';
import { flushJSONEditorCache } from '$utils/webCache';
import EditorThemeProvider from '../EditorTheme';
import type { ComponentEvents } from '$customRenderers/EventAction/types';
import './index.scss';

interface JSONEditorProps {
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
    tabType?: any; // 'line' | 'card' | 'editable-card'
    [key: string]: any;
  };
  schemaStore: SchemaStore;
  jsonStore: JSONStore;
  [key: string]: any;
}

interface JSONDataEditorState {
  // viewStyle: 'fold' | 'tabs';
}

class JSONDataEditor extends React.PureComponent<
  JSONEditorProps,
  JSONDataEditorState
> {
  /**
   * 在生成表单数据前为事件字段提供实例默认值。schema2json 会把缺失的事件字段补为 {}，
   * 因此要在此之前绑定默认规则，才能区分「尚未配置」和「用户已清空」。
   * 只沿 properties 与 items 访问字段，按需复制变动分支，不修改宿主 Schema、业务默认值或其他实例。
   */
  private static withEventDefaults(schema: any, rules?: ComponentEvents): any {
    if (!schema || typeof schema !== 'object') return schema;
    if (schema.type === 'event-action') {
      // 旧字段中的 default 不再决定面板初值。显式传入的 jsonData 由现有转换逻辑优先保留。
      return schema.default === rules ? schema : { ...schema, default: rules };
    }
    if (schema.type === 'array') {
      const items = JSONDataEditor.withEventDefaults(schema.items, rules);
      return items === schema.items ? schema : { ...schema, items };
    }
    const { properties } = schema;
    if (!properties) return schema;
    let next = properties;
    for (const key of Object.keys(properties)) {
      const field = JSONDataEditor.withEventDefaults(properties[key], rules);
      if (field !== properties[key]) {
        if (next === properties) next = { ...properties };
        next[key] = field;
      }
    }
    return next === properties ? schema : { ...schema, properties: next };
  }

  constructor(props: JSONEditorProps) {
    super(props);

    const { initJSONSchemaData, setPageScreen } = this.props.schemaStore || {};
    const { initJSONData, initOnChange, setOptions, initEditorKey } =
      this.props.jsonStore || {};

    // 根据props.schemaData对jsonSchema进行初始化
    if (props.schemaData) {
      initJSONSchemaData(
        JSONDataEditor.withEventDefaults(
          props.schemaData,
          props.options?.default,
        ),
      );
      // 根据props.jsonData对jsonData进行初始化
      initJSONData(props.jsonData);
    } else if (props.jsonData) {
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
  }

  /**
   * 卸载编辑器时把内存中尚未写入的缓存立即同步到 sessionStorage。
   */
  componentWillUnmount() {
    flushJSONEditorCache();
  }

  /* 获取schema展示风格模式 */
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
  componentWillReceiveProps(nextProps: BaseRendererProps) {
    const { initJSONSchemaData, JSONSchemaChange, setPageScreen } =
      this.props.schemaStore;
    const { initJSONData, initOnChange, setOptions } = this.props.jsonStore;
    if (nextProps.onChange !== this.props.onChange)
      initOnChange(nextProps.onChange);

    const dataChanged = nextProps.jsonData !== this.props.jsonData;
    let schemaChanged = !isEqual(nextProps.schemaData, this.props.schemaData);
    let schema = nextProps.schemaData;
    if (
      !schema &&
      nextProps.jsonData != null &&
      (dataChanged || schemaChanged)
    ) {
      schema = json2schema(nextProps.jsonData);
      schemaChanged =
        schemaChanged || !isEqual(schema, json2schema(this.props.jsonData));
    }
    // 更新默认规则只影响尚未赋值的字段，不能覆盖已经保存的动作或显式清空的事件表。
    if (
      schema &&
      (schemaChanged ||
        !isEqual(nextProps.options?.default, this.props.options?.default))
    ) {
      schema = JSONDataEditor.withEventDefaults(
        schema,
        nextProps.options?.default,
      );
      // 仅切换实例默认值时更新后续初始化使用的 Schema。走结构变更流程会触发 reset，
      // 导致用户编辑过的其他字段或主动清空的事件丢失。若本轮也有新数据，由下方统一初始化。
      if (!schemaChanged) initJSONSchemaData(schema);
    }
    if (schemaChanged) {
      if (dataChanged) JSONSchemaChange(schema, nextProps.jsonData);
      else JSONSchemaChange(schema);
    } else if (dataChanged) {
      initJSONData(nextProps.jsonData);
    }
    if (nextProps.options?.wideScreen !== this.props.options?.wideScreen) {
      setPageScreen(nextProps.options?.wideScreen);
    }
    if (!isEqual(nextProps.options, this.props.options))
      setOptions(nextProps.options);
  }

  /* schema一级字段Title显示 */
  renderHeader = (format: string) => {
    switch (format) {
      case 'func':
        return '功能设置';
      case 'style':
        return '样式设置';
      case 'data':
        return '数据设置';
      default:
        return '属性设置';
    }
  };

  render() {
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
    const isEmpty = isEmptySchema(jsonSchema); // 判断是否是空的schema
    const isStructured = isStructuredSchema(jsonSchema); // 判断是否是结构化的schema数据
    /**
     * 备注：此处单独将object进行渲染，主要是为了将Tree根组件抽离出来（以便在此将组件专用的配置数据分类展示），
     * */
    return (
      <EditorThemeProvider theme={options.theme}>
        {isEmpty && (
          <p className="json-editor-empty">当前jsonSchema没有数据内容</p>
        )}
        {!isEmpty && !jsonView && (
          <>
            {/* 作为结构性schema进行渲染 */}
            {isStructured && (
              <>
                {viewStyle === 'fold' && (
                  <Collapse
                    defaultActiveKey={jsonSchema.propertyOrder}
                    expandIconPosition="right"
                    bordered={false}
                  >
                    {jsonSchema.propertyOrder.map(
                      (key: string, index: number) => {
                        /** 1. 获取当前元素的路径值 */
                        const currentIndexRoute = String(index);
                        const currentKeyRoute = key; // key路径值，后续用于从jsonData中提取当前元素的数值
                        /** 2. 获取当前元素的key值 */
                        const currentJsonKey = key;
                        /** 3. 获取当前元素的json结构对象 */
                        const currentSchemaData =
                          jsonSchema.properties[currentJsonKey];
                        const curType = currentSchemaData.type;

                        /** 获取当前元素的id，用于做唯一标识 */
                        const nodeKey = `${curType}-${currentJsonKey}`;

                        if (
                          currentSchemaData.propertyOrder &&
                          currentSchemaData.propertyOrder.length > 0
                        ) {
                          return (
                            <Panel
                              header={
                                currentSchemaData.title ||
                                this.renderHeader(curType)
                              }
                              key={key}
                              // key={currentJsonKey}
                            >
                              {MappingRender({
                                parentType: curType,
                                jsonKey: currentJsonKey,
                                indexRoute: currentIndexRoute,
                                keyRoute: currentKeyRoute,
                                nodeKey,
                                targetJsonSchema: currentSchemaData,
                                wrapWithPanel: false,
                                schemaStore,
                                jsonStore,
                              })}
                            </Panel>
                          );
                        }
                        return '';
                      },
                    )}
                  </Collapse>
                )}
                {viewStyle === 'tabs' && (
                  <Tabs
                    className={`tabs-schema-box`}
                    defaultActiveKey={jsonSchema.propertyOrder[0]}
                    centered={true}
                    hideAdd={true}
                    tabPosition={tabPosition ?? 'center'}
                    type={tabType ?? 'line'}
                  >
                    {jsonSchema.propertyOrder.map(
                      (key: string, index: number) => {
                        /** 1. 获取当前元素的路径值 */
                        const currentIndexRoute = String(index);
                        const currentKeyRoute = key; // key路径值，后续用于从jsonData中提取当前元素的数值
                        /** 2. 获取当前元素的key值 */
                        const currentJsonKey = key;
                        /** 3. 获取当前元素的json结构对象 */
                        const currentSchemaData =
                          jsonSchema.properties[currentJsonKey];
                        const curType = currentSchemaData.type;

                        /** 5. 获取当前元素的id，用于做唯一标识 */
                        const nodeKey = `${curType}-${currentJsonKey}`;

                        if (
                          currentSchemaData.propertyOrder &&
                          currentSchemaData.propertyOrder.length > 0
                        ) {
                          return (
                            <TabPane
                              tab={
                                currentSchemaData.title ||
                                this.renderHeader(curType)
                              }
                              key={key}
                              // key={currentJsonKey}
                              closable={false}
                              className={`tabs-schema-item`}
                            >
                              {MappingRender({
                                parentType: curType,
                                jsonKey: currentJsonKey,
                                indexRoute: currentIndexRoute,
                                keyRoute: currentKeyRoute,
                                nodeKey,
                                targetJsonSchema: currentSchemaData,
                                wrapWithPanel: false,
                                schemaStore,
                                jsonStore,
                              })}
                            </TabPane>
                          );
                        }
                        return '';
                      },
                    )}
                  </Tabs>
                )}
              </>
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
            kind="object"
            // key={`${lastUpdateTime}-${jsonLastUpdateTime}-jsonView`}
            jsonData={jsonStore?.JSONEditorObj}
            readOnly={jsonViewReadOnly ?? true}
            onChange={jsonChange}
            maxLines={30}
          />
        )}
      </EditorThemeProvider>
    );
  }
}

export default inject((stores: StoresInterface) => ({
  schemaStore: stores.JSONSchemaStore,
  jsonStore: stores.JSONEditorStore,
}))(observer(JSONDataEditor));
