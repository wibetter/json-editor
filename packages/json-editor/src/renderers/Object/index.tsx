/*
 * 按对象的属性顺序和分页范围计算子字段路径，递归渲染当前页。
 * 支持折叠与 JSON 源码编辑，按当前路径区分嵌套对象更新和根数据替换。
 */

import { listPage } from '../../utils/listPage';
import * as React from 'react';
import { omit } from 'lodash';
// import { inject, observer } from 'mobx-react';
import { registerRenderer } from '$core/factory';
import { toJS } from 'mobx';
import { BaseRendererProps } from '$types/index';
import { Pagination, Tooltip } from 'antd';
import {
  DownOutlined,
  InfoCircleOutlined,
  RightOutlined,
} from '@ant-design/icons';
// @ts-ignore
import { truncate, fieldSegment } from '@wibetter/json-utils';
import { protectedTree } from '$utils/readOnly';
import JsonView from '$components/JsonView/index';
import { catchJsonDataByWebCache } from '$mixins/index';
import { saveJSONEditorCache, getJSONEditorCache } from '$utils/webCache';
// @ts-ignore
import CodeIcon from '$assets/img/code.svg';
import { buildStyle } from '$utils/index';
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
    const { keyRoute } = this.props;
    const cached =
      this.props.jsonStore.options?.cache !== false
        ? getJSONEditorCache(
            this.props.jsonStore.editorKey + 'collapse:' + keyRoute,
          )
        : undefined;
    const isClosed = cached ?? this.state.isClosed;

    this.setState({
      isClosed: !isClosed,
    });
    event.preventDefault();
    event.stopPropagation();

    // 缓存当前折叠状态
    if (this.props.jsonStore?.options?.cache !== false)
      saveJSONEditorCache(
        this.props.jsonStore.editorKey + 'collapse:' + keyRoute,
        !isClosed,
      );
  }

  /** 按属性顺序生成当前页子字段的路径，切换源码时按根对象或嵌套对象分别提交。 */
  render() {
    const { schemaStore, jsonStore } = this.props;
    const { pageScreen } = schemaStore || {};
    const { getJSONDataByKeyRoute } = jsonStore || {};

    const {
      indexRoute,
      jsonKey,
      nodeKey,
      keyRoute,
      targetJsonSchema,
      isArrayItem,
      renderChild,
    } = this.props;
    const { jsonView, isClosed: _isClosed } = this.state;

    // 是否显示源码切换按钮
    const showCodeViewBtn = targetJsonSchema.showCodeViewBtn ?? true;

    // 是否包装在面板中，默认包装在面板中
    const wrapWithPanel =
      this.props.wrapWithPanel ?? targetJsonSchema.wrapWithPanel ?? true;

    // 获取前端缓存中的折叠数据
    let isClosed = _isClosed;
    const collapseCacheData =
      this.props.jsonStore?.options?.cache === false
        ? undefined
        : getJSONEditorCache(
            this.props.jsonStore.editorKey + 'collapse:' + keyRoute,
          );
    if (collapseCacheData !== undefined) {
      isClosed = collapseCacheData;
    }

    const boxTitle = targetJsonSchema.boxTitle ?? '对象配置';

    const total = targetJsonSchema.propertyOrder?.length || 0;
    const enablePagination = targetJsonSchema.enablePagination ?? false;
    const { page, start, end, pageSize } = listPage(
      total,
      this.state.page,
      targetJsonSchema.pageSize,
      enablePagination,
    );

    const style = targetJsonSchema.style
      ? buildStyle(toJS(targetJsonSchema.style))
      : {};
    const titleStyle = targetJsonSchema.titleStyle
      ? buildStyle(toJS(targetJsonSchema.titleStyle))
      : {};
    const contentStyle = targetJsonSchema.contentStyle
      ? buildStyle(toJS(targetJsonSchema.contentStyle))
      : {};

    return (
      <div
        className={
          pageScreen === 'wideScreen'
            ? 'object-schema-warp wide-screen-element-warp'
            : 'object-schema-warp mobile-screen-element-warp'
        }
        // key={nodeKey}
        id={nodeKey}
        style={style}
      >
        {!isArrayItem && wrapWithPanel && (
          <div className="element-title" style={titleStyle}>
            <Tooltip
              title={
                pageScreen === 'wideScreen' ? targetJsonSchema.description : ''
              }
              placement="top"
            >
              <span className="title-text" title={targetJsonSchema.title}>
                {targetJsonSchema.title}
                {targetJsonSchema.showKey && (
                  <span>（{truncate(jsonKey || '', { length: 15 })}）</span>
                )}
              </span>
            </Tooltip>
            {pageScreen === 'mobileScreen' && targetJsonSchema.description && (
              <Tooltip title={targetJsonSchema.description} placement="top">
                <InfoCircleOutlined className="info-icon" />
              </Tooltip>
            )}
          </div>
        )}
        <div
          className="element-title-card-warp content-item"
          style={contentStyle}
        >
          {!isArrayItem && wrapWithPanel && (
            <div className="element-title" onClick={this.collapseChange}>
              <button
                type="button"
                className="je-action je-collapse"
                aria-label={`${isClosed ? '展开' : '折叠'}${targetJsonSchema.title || boxTitle}`}
                aria-expanded={!isClosed}
              >
                <span className="title-text">{boxTitle}&nbsp;</span>
                {isClosed ? (
                  <RightOutlined className="close-operate-btn" />
                ) : (
                  <DownOutlined className="close-operate-btn" />
                )}
              </button>

              {showCodeViewBtn && (
                <button
                  type="button"
                  className="je-action display-source-btn"
                  aria-pressed={jsonView}
                  aria-label={`${jsonView ? '关闭' : '开启'}${targetJsonSchema.title || boxTitle}源码`}
                  onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
                    this.setState({
                      jsonView: !jsonView,
                    });
                    event.preventDefault();
                    event.stopPropagation();
                  }}
                >
                  <Tooltip title={jsonView ? '关闭源码模式' : '开启源码模式'}>
                    <CodeIcon
                      className={jsonView ? 'info-icon active' : 'info-icon'}
                    />
                  </Tooltip>
                </button>
              )}
            </div>
          )}
          <div
            className={`content-item ${
              !isArrayItem && wrapWithPanel ? 'object-content' : ''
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
                    ...omit(this.props, ['wrapWithPanel']),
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
      </div>
    );
  }
}

// 注册成一个json-editor渲染器
registerRenderer({
  type: 'object',
  component: ObjectSchema,
});

export default ObjectSchema;
