/*
 * 按对象的属性顺序和分页范围计算子字段路径，递归渲染当前页。
 * 支持折叠与 JSON 源码编辑，按当前路径区分嵌套对象更新和根数据替换。
 */

import { listPage } from '../../utils/listPage';
import * as React from 'react';
import { omit } from 'lodash';
// import { inject, observer } from 'mobx-react';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import { Pagination } from 'antd';
import { objectSummary } from '$utils/panelSummary';
import { fieldSegment } from '@wibetter/json-utils';
import { protectedTree } from '$utils/readOnly';
import JsonView from '$components/JsonView/lazy';
import { catchJsonDataByWebCache } from '$mixins/index';
import { saveJSONEditorCache, getJSONEditorCache } from '$utils/webCache';
import PanelHeader, { PanelFieldTitle } from '$components/PanelHeader';
import { buildStyle } from '$utils/index';
import FieldRoot from '$components/FieldRoot';
import './index.scss';

interface ObjectSchemaState {
  page: number;
  jsonView: boolean;
  isClosed: boolean;
}

class ObjectSchema extends React.PureComponent<
  BaseRendererProps,
  ObjectSchemaState
> {
  /** 初始化对象的分页和视图状态，默认展开第一页的表单内容。 */
  constructor(props: BaseRendererProps) {
    super(props);

    this.state = {
      page: 1,
      jsonView: false, // 是否显示code模式
      isClosed: false, // 是否为关闭状态，默认是开启状态
    };

    this.collapseChange = this.collapseChange.bind(this);
  }

  /** 首次渲染前按编辑器标识、路径和类型尝试恢复对象字段的缓存值。 */
  componentWillMount() {
    catchJsonDataByWebCache.call(this);
  }

  /** 仅在字段路径改变时查询新位置的缓存，避免普通属性更新触发重复恢复。 */
  componentWillReceiveProps(nextProps: BaseRendererProps) {
    if (nextProps.keyRoute !== this.props.keyRoute) {
      catchJsonDataByWebCache.call(this, nextProps.keyRoute);
    }
  }

  /** 切换当前对象的展开状态，阻止事件冒泡，并按配置缓存折叠选择。 */
  collapseChange(event: React.MouseEvent) {
    const { keyRoute, jsonStore } = this.props;
    const cached = getJSONEditorCache(
      jsonStore,
      'collapse',
      'collapse:' + keyRoute,
    );
    const isClosed = cached ?? this.state.isClosed;

    this.setState({
      isClosed: !isClosed,
    });
    event.preventDefault();
    event.stopPropagation();

    saveJSONEditorCache(
      jsonStore,
      'collapse',
      'collapse:' + keyRoute,
      !isClosed,
    );
  }

  /** 按属性顺序生成当前页子字段的路径，切换源码时按根对象或嵌套对象分别提交。 */
  render() {
    const { schemaStore, jsonStore } = this.props;
    const { pageScreen } = schemaStore || {};
    const read = jsonStore.readField || jsonStore.getJSONDataByKeyRoute;

    const {
      indexRoute,
      jsonKey,
      nodeKey,
      keyRoute,
      targetJsonSchema,
      isArrayItem,
      renderChild,
    } = this.props;

    // 是否显示源码切换按钮
    const showCodeViewBtn = targetJsonSchema.showCodeViewBtn ?? true;

    // 是否包装在面板中，默认包装在面板中
    const wrapWithPanel =
      this.props.wrapWithPanel ?? targetJsonSchema.wrapWithPanel ?? true;

    // 无面板对象和数组行本身没有展开入口，不能让旧的折叠缓存或源码状态遮住子字段。
    const panel = !isArrayItem && wrapWithPanel;
    const grouped = panel && targetJsonSchema.grouped === true;
    const card = panel && !grouped;
    const isClosed =
      panel &&
      (getJSONEditorCache(jsonStore, 'collapse', 'collapse:' + keyRoute) ??
        this.state.isClosed);
    const jsonView = panel && showCodeViewBtn && this.state.jsonView;

    // 只在收起后订阅需要的值，展开状态仍由每个子字段独立更新。
    const summary = isClosed
      ? objectSummary(targetJsonSchema, read(keyRoute), read(''))
      : undefined;

    /** 从摘要直接进入源码时同步打开面板。退出源码仍保留原来的分页和子字段提交路径。 */
    const toggleSource = () => {
      if (isClosed)
        saveJSONEditorCache(
          jsonStore,
          'collapse',
          'collapse:' + keyRoute,
          false,
        );
      this.setState({ jsonView: !jsonView, isClosed: false });
    };

    const total = targetJsonSchema.propertyOrder?.length || 0;
    const enablePagination = targetJsonSchema.enablePagination ?? false;
    const { page, start, end, pageSize } = listPage(
      total,
      this.state.page,
      targetJsonSchema.pageSize,
      enablePagination,
    );

    const wideScreen = pageScreen === 'wideScreen';
    const layout = wideScreen
      ? 'wide-screen-element-warp'
      : 'mobile-screen-element-warp';
    const fieldTitle = {
      jsonKey,
      titleStyle: buildStyle(targetJsonSchema.titleStyle),
      wideScreen,
    };
    // 分组模式把同一套操作和摘要移到字段标题位置，内容区继续承载子字段。
    const header = (
      <PanelHeader
        schema={targetJsonSchema}
        fieldTitle={grouped ? fieldTitle : undefined}
        summary={summary}
        isClosed={isClosed}
        onToggle={this.collapseChange}
        jsonView={jsonView}
        onToggleSource={showCodeViewBtn ? toggleSource : undefined}
      />
    );

    return (
      <FieldRoot
        className={`object-schema-warp ${layout}${grouped ? ' je-object-group' : ''}`}
        id={nodeKey}
        schema={targetJsonSchema}
      >
        {card && <PanelFieldTitle schema={targetJsonSchema} {...fieldTitle} />}
        {grouped && header}
        <div
          className={`element-title-card-warp content-item${card ? ' je-panel' : ''}`}
          style={buildStyle(targetJsonSchema.contentStyle)}
        >
          {card && header}
          <div
            className={`content-item ${
              panel ? 'object-content' : ''
            } ${jsonView ? 'json-view-array' : ''} ${isClosed ? 'closed' : ''}`}
          >
            {!jsonView &&
              targetJsonSchema.propertyOrder &&
              targetJsonSchema.propertyOrder
                .slice(start, end)
                .map((key: string, offset: number) => {
                  if (!key.trim())
                    return (
                      <p role="alert" key={key}>
                        空字段名已保留，请在设计器中重命名后编辑。
                      </p>
                    );
                  const index = start + offset;
                  /** 1. 获取当前元素的路径值 */
                  const currentIndexRoute = indexRoute
                    ? `${indexRoute}-${index}`
                    : `${index}`;
                  const currentKeyRoute = keyRoute
                    ? `${keyRoute}-${fieldSegment(key)}`
                    : fieldSegment(key); // key路径值，后续用于从jsonData中提取当前元素的数值
                  /** 2. 获取当前元素的key值 */
                  const currentJsonKey = key;
                  /** 3. 获取当前元素的json结构对象 */
                  const currentSchemaData =
                    targetJsonSchema.properties[currentJsonKey];
                  /** 4. 判断是否是容器类型元素，如果是则禁止选中 */
                  const curType = currentSchemaData.type;
                  /** 5. 获取当前元素的id，用于做唯一标识 */
                  const childNodeKey = `${nodeKey}-${curType}-${currentJsonKey}`;

                  return renderChild({
                    // 仅直接作为数组项的对象省略标题。其内部对象继续服从自己的面板设置。
                    ...omit(this.props, ['wrapWithPanel', 'isArrayItem']),
                    parentType: curType,
                    jsonKey: currentJsonKey,
                    indexRoute: currentIndexRoute,
                    keyRoute: currentKeyRoute,
                    nodeKey: childNodeKey,
                    targetJsonSchema: currentSchemaData,
                  });
                })}
            {!jsonView && enablePagination && total > pageSize && (
              <Pagination
                align="end"
                current={page}
                pageSize={pageSize}
                total={total}
                showSizeChanger={false}
                onChange={(page) => this.setState({ page })}
              />
            )}
            {jsonView && (
              <JsonView
                kind="object"
                jsonData={jsonStore.getJSONDataByKeyRoute(keyRoute)}
                readOnly={protectedTree(targetJsonSchema)}
                onChange={(value) =>
                  keyRoute
                    ? jsonStore.updateFormValueData(keyRoute, value)
                    : jsonStore.jsonChange(value)
                }
                maxLines={10}
              />
            )}
          </div>
        </div>
      </FieldRoot>
    );
  }
}

// 注册成一个json-editor渲染器
registerRenderer({
  type: 'object',
  component: ObjectSchema,
});

export default ObjectSchema;
