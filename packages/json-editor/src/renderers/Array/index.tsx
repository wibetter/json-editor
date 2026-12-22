/*
 * 按页递归渲染数组项，用稳定的行标识跟踪展开状态，按当前下标定位数据。
 * 提供新增、复制、删除、上下移动和源码编辑入口，并按配置检查数组长度限制。
 */

import { listPage, rowIds } from '../../utils/listPage';
import * as React from 'react';
// import { inject, observer } from 'mobx-react';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import { toJS } from 'mobx';
import { Pagination, message, Tooltip, Popconfirm } from 'antd';
import {
  RightOutlined,
  DownOutlined,
  InfoCircleOutlined,
  PlusOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons';
import { truncate } from '@wibetter/json-utils';
import { saveJSONEditorCache, getJSONEditorCache } from '$utils/webCache';
import { protectedTree } from '$utils/readOnly';
import JsonView from '$components/JsonView/index';
import { isArray } from '$utils/typeof';
import { buildStyle } from '$utils/index';
import { catchJsonDataByWebCache } from '$mixins/index';
import './index.scss';
// @ts-ignore
import DeleteIcon from '$assets/img/delete.svg';
// @ts-ignore
import AddElemIcon from '$assets/img/addElem.svg';
// @ts-ignore
import CodeIcon from '$assets/img/code.svg';

interface ArraySchemaState {
  activeRowId?: number | null;
  currentActiveArrIndex: number;
  page: number;
  jsonView: boolean;
  isClosed: boolean;
  hoverIndex: number;
}

/**
 * 数组类型：用于展示数组类型的配置字段
 * 功能点：拖拽排序【新增】、上下移动子项、新增子项、复制子项、删除子项、折叠、源码模式切换
 * 展示：以折叠面板形式展示
 */
class ArraySchema extends React.PureComponent<
  BaseRendererProps,
  ArraySchemaState
> {
  private panel = React.createRef<HTMLDivElement>();
  private focusRow = (index: number) => {
    requestAnimationFrame(() => {
      const panel = this.panel.current;
      if (!panel) return;
      const rows = panel.querySelectorAll<HTMLButtonElement>(
        ':scope > .array-content > .array-item > .array-item-header > button',
      );
      (
        rows[Math.min(index, rows.length - 1)] ??
        panel.querySelector<HTMLButtonElement>('.array-add-child-btn')
      )?.focus();
    });
  };

  /** 初始化页码、源码视图和展开状态，并绑定行操作与折叠事件。 */
  constructor(props: BaseRendererProps) {
    super(props);

    this.state = {
      currentActiveArrIndex: -1, // 记录当前展开的数组项，默认展开第一个数组项
      page: 1,
      jsonView: false, // 是否显示code模式
      isClosed: false, // 是否为关闭状态，默认是开启状态
      hoverIndex: -1, // 记录当前处于hover中的数据项
    };
    this.addArrayItem = this.addArrayItem.bind(this);
    this.deleteArrItem = this.deleteArrItem.bind(this);
    this.elemHoverEnterEvent = this.elemHoverEnterEvent.bind(this);
    this.elemHoverLeaveEvent = this.elemHoverLeaveEvent.bind(this);
    this.collapseChange = this.collapseChange.bind(this);
    this.arrayCollapseChange = this.arrayCollapseChange.bind(this);
  }

  /** 首次渲染前按编辑器标识、路径和类型尝试恢复数组字段的缓存值。 */
  componentWillMount() {
    catchJsonDataByWebCache.call(this);
  }

  /** 仅在字段路径改变时查询新位置的缓存，避免普通属性更新触发重复恢复。 */
  componentWillReceiveProps(nextProps: BaseRendererProps) {
    if (nextProps.keyRoute !== this.props.keyRoute) {
      catchJsonDataByWebCache.call(this, nextProps.keyRoute);
    }
  }

  /** 达到 maximum-child 上限时提示用户，否则交给 Store 新增或复制数组项。 */
  addArrayItem = (keyRoute: string, curArr: any[], curArrIndex?: number) => {
    const { addArrayItem } = this.props.jsonStore || {};
    const maximumChild = this.props.targetJsonSchema['maximum-child'];
    if (
      curArr &&
      maximumChild != null &&
      maximumChild !== '' &&
      curArr.length >= maximumChild
    ) {
      message.warning(`添加失败，最多可添加${maximumChild}个子项`);
    } else {
      const index = curArrIndex === undefined ? curArr.length : curArrIndex + 1;
      const { pageSize, enablePagination } = this.props.targetJsonSchema;
      addArrayItem(keyRoute, curArrIndex);
      const limit = listPage(curArr.length, 1, pageSize).pageSize;
      this.setState({
        page: enablePagination === false ? 1 : Math.floor(index / limit) + 1,
        ...(curArrIndex === undefined
          ? { activeRowId: rowIds(curArr)[index] }
          : {}),
      });
    }
  };

  /** 确认删除后仍能满足 minimum-child 限制时，按实际下标删除该行。 */
  deleteArrItem = (keyRoute: string, arrIndex: number, curArr: any[]) => {
    const { deleteArrayIndex } = this.props.jsonStore || {};
    const minimumChild = this.props.targetJsonSchema['minimum-child'];
    if (curArr && minimumChild && curArr.length <= minimumChild) {
      message.warning(`删除失败，至少需要保留${minimumChild}个子项`);
    } else {
      deleteArrayIndex(keyRoute, arrIndex);
    }
  };

  /**
   * 鼠标进入新行时记录其下标，阻止事件继续传递到外层数组。
   */
  elemHoverEnterEvent = (event: React.MouseEvent, currentIndex: number) => {
    event.stopPropagation();

    // 当前元素没有在选中态，且不是上一次hover态的元素
    if (currentIndex !== this.state.hoverIndex) {
      this.setState({
        hoverIndex: currentIndex,
      });
    }
  };

  /**
   * 仅在离开的行仍是当前悬停行时清除此标记。
   */
  elemHoverLeaveEvent = (event: React.MouseEvent, currentIndex: number) => {
    event.stopPropagation();
    // 当前元素没有在选中态，且不是上一次hover态的元素
    if (currentIndex === this.state.hoverIndex) {
      this.setState({
        hoverIndex: -1,
      });
    }
  };

  /** 切换整个数组的折叠状态，启用缓存时以字段路径保存本次选择。 */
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

  /**
   * 根据稳定行 ID 切换展开项，使展开状态跟随同一行。缓存保留当前下标，供下次挂载恢复。
   */
  arrayCollapseChange(
    event: React.MouseEvent,
    arrIndex: number,
    rowId: number,
    open: boolean,
  ) {
    const { keyRoute } = this.props;
    const newArrIndex = open ? -1 : arrIndex;
    this.setState({
      activeRowId: open ? null : rowId,
      currentActiveArrIndex: newArrIndex,
    });
    event.preventDefault();
    event.stopPropagation();

    // 缓存当前折叠状态
    if (this.props.jsonStore?.options?.cache !== false)
      saveJSONEditorCache(
        this.props.jsonStore.editorKey + 'active:' + keyRoute,
        newArrIndex,
      );
  }

  /** 按当前页计算行下标和稳定标识，渲染各行与操作栏，源码模式下编辑完整数组。 */
  render() {
    const { schemaStore, jsonStore } = this.props;
    const { pageScreen } = schemaStore || {};
    const { getJSONDataByKeyRoute, sortArrayItem } = jsonStore || {};

    const {
      keyRoute,
      jsonKey,
      nodeKey,
      indexRoute,
      targetJsonSchema,
      renderChild,
    } = this.props;
    const {
      jsonView,
      isClosed: _isClosed,
      currentActiveArrIndex: _currentActiveArrIndex,
    } = this.state;
    const curType = targetJsonSchema.type;
    // 是否显示源码切换按钮
    const showCodeViewBtn = targetJsonSchema.showCodeViewBtn ?? true;
    // 从jsonData中获取对应的数值
    let curJsonData = (jsonStore.readField || getJSONDataByKeyRoute)(keyRoute); // json内容数据
    if (!isArray(curJsonData)) curJsonData = [];
    const ids = rowIds(curJsonData);
    const enablePagination = targetJsonSchema.enablePagination ?? true;
    const { page, start, end, pageSize } = listPage(
      curJsonData.length,
      this.state.page,
      targetJsonSchema.pageSize,
      enablePagination,
    );
    const arrayItemsDataObj = targetJsonSchema.items; // schema数据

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
    let currentActiveArrIndex = _currentActiveArrIndex;
    const activeArrIndexCache =
      this.props.jsonStore?.options?.cache === false
        ? undefined
        : getJSONEditorCache(
            this.props.jsonStore.editorKey + 'active:' + keyRoute,
          );
    if (activeArrIndexCache !== undefined) {
      currentActiveArrIndex = activeArrIndexCache;
    }

    const activeId = this.state.activeRowId;
    const activeRow =
      activeId === undefined ? ids[currentActiveArrIndex] : activeId;

    const boxTitle = targetJsonSchema.boxTitle ?? '数据配置';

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
            ? 'wide-screen-element-warp'
            : 'mobile-screen-element-warp'
        }
        // key={`${nodeKey}-${triggerChange}`}
        id={nodeKey}
        style={style}
      >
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
                <span>（{truncate(jsonKey!, { length: 15 })}）</span>
              )}
            </span>
          </Tooltip>
          {pageScreen === 'mobileScreen' && targetJsonSchema.description && (
            <Tooltip title={targetJsonSchema.description} placement="top">
              <InfoCircleOutlined className="info-icon" />
            </Tooltip>
          )}
        </div>
        <div
          ref={this.panel}
          className="array-schema-box content-item"
          style={contentStyle}
        >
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

            {!targetJsonSchema.readOnly && (
              <Tooltip title="添加数据项">
                <button
                  type="button"
                  className="je-action array-add-child-btn"
                  aria-label={`添加${targetJsonSchema.title || boxTitle}项`}
                  onClick={(event: React.MouseEvent<HTMLElement>) => {
                    this.addArrayItem(keyRoute!, curJsonData);
                    event.preventDefault();
                    event.stopPropagation();
                  }}
                >
                  <PlusOutlined aria-hidden="true" />
                </button>
              </Tooltip>
            )}
          </div>
          <div
            className={`array-content ${jsonView ? 'json-view-array' : ''} ${
              isClosed ? 'closed' : ''
            }`}
          >
            {!jsonView && !curJsonData.length && (
              <div className="array-empty">暂无数据</div>
            )}
            {!jsonView &&
              isArray(curJsonData) &&
              curJsonData
                .slice(start, end)
                .map((_arrItem: any, offset: number) => {
                  const arrIndex = start + offset;
                  const curNodeKey = `${nodeKey}-array-items-${ids[arrIndex]}`;
                  const curIndexRoute = indexRoute ? `${indexRoute}-0` : '0';
                  const curKeyRoute = keyRoute
                    ? `${keyRoute}-${arrIndex}`
                    : `${arrIndex}`;

                  return (
                    <div className="array-item" key={curNodeKey}>
                      <div
                        className="array-item-header"
                        onClick={(event: React.MouseEvent<HTMLDivElement>) => {
                          this.arrayCollapseChange(
                            event,
                            arrIndex,
                            ids[arrIndex],
                            activeRow === ids[arrIndex],
                          );
                        }}
                        onMouseMove={(
                          event: React.MouseEvent<HTMLDivElement>,
                        ) => {
                          this.elemHoverEnterEvent(event, arrIndex);
                        }}
                        onMouseLeave={(
                          event: React.MouseEvent<HTMLDivElement>,
                        ) => {
                          this.elemHoverLeaveEvent(event, arrIndex);
                        }}
                      >
                        <button
                          className="je-action array-title-text"
                          type="button"
                          aria-expanded={activeRow === ids[arrIndex]}
                          aria-label={`${arrayItemsDataObj.title || '数组项'} 第${arrIndex + 1}行`}
                        >
                          {arrayItemsDataObj.title}/{arrIndex + 1}
                        </button>
                        <div className="array-operate-box">
                          {activeRow !== ids[arrIndex] ? (
                            <RightOutlined className="close-operate-btn array-operate-btn" />
                          ) : (
                            <DownOutlined className="close-operate-btn array-operate-btn" />
                          )}
                          {!targetJsonSchema.readOnly && (
                            <>
                              {' '}
                              <Tooltip
                                title={`删除${arrayItemsDataObj.title}/${arrIndex + 1}`}
                              >
                                <Popconfirm
                                  placement="top"
                                  title={`确定要删除${arrayItemsDataObj.title}/${
                                    arrIndex + 1
                                  }吗？`}
                                  onCancel={(event?: React.MouseEvent) => {
                                    event?.preventDefault();
                                    event?.stopPropagation();
                                  }}
                                  onConfirm={(event?: React.MouseEvent) => {
                                    this.deleteArrItem(
                                      keyRoute!,
                                      arrIndex,
                                      curJsonData,
                                    );
                                    this.focusRow(offset);
                                    event?.preventDefault();
                                    event?.stopPropagation();
                                  }}
                                  okButtonProps={{ autoFocus: true }}
                                  okText="确定"
                                  cancelText="取消"
                                >
                                  <button
                                    type="button"
                                    className="je-action"
                                    aria-label={`删除第${arrIndex + 1}行`}
                                    onClick={(event: React.MouseEvent) => {
                                      event?.preventDefault();
                                      event?.stopPropagation();
                                    }}
                                  >
                                    <DeleteIcon
                                      className="delete-operate-btn array-operate-btn"
                                      aria-hidden="true"
                                    />
                                  </button>
                                </Popconfirm>
                              </Tooltip>
                              <Tooltip
                                title={`复制${arrayItemsDataObj.title}/${arrIndex + 1}`}
                              >
                                <button
                                  type="button"
                                  className="je-action"
                                  aria-label={`复制第${arrIndex + 1}行`}
                                  onClick={(event: React.MouseEvent) => {
                                    this.addArrayItem(
                                      keyRoute!,
                                      curJsonData,
                                      arrIndex,
                                    );
                                    event.preventDefault();
                                    event.stopPropagation();
                                  }}
                                >
                                  <AddElemIcon
                                    className="array-operate-btn"
                                    aria-hidden="true"
                                  />
                                </button>
                              </Tooltip>
                              {arrIndex !== 0 && (
                                <Tooltip title={`向上移动`}>
                                  <button
                                    type="button"
                                    className="je-action array-operate-btn"
                                    aria-label={`向上移动第${arrIndex + 1}行`}
                                    onClick={(
                                      event: React.MouseEvent<HTMLElement>,
                                    ) => {
                                      sortArrayItem(keyRoute!, arrIndex, 'up');
                                      event?.preventDefault();
                                      event?.stopPropagation();
                                    }}
                                  >
                                    <ArrowUpOutlined aria-hidden="true" />
                                  </button>
                                </Tooltip>
                              )}
                              {arrIndex !== curJsonData.length - 1 && (
                                <Tooltip title={`向下移动`}>
                                  <button
                                    type="button"
                                    className="je-action array-operate-btn"
                                    aria-label={`向下移动第${arrIndex + 1}行`}
                                    onClick={(event: React.MouseEvent) => {
                                      if (keyRoute != null) {
                                        sortArrayItem?.(
                                          keyRoute,
                                          arrIndex,
                                          'down',
                                        );
                                      }
                                      event?.preventDefault();
                                      event?.stopPropagation();
                                    }}
                                  >
                                    <ArrowDownOutlined aria-hidden="true" />
                                  </button>
                                </Tooltip>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                      <div
                        className={`array-item-content ${
                          activeRow === ids[arrIndex] ? 'open' : 'closed'
                        }`}
                        // key={curNodeKey}
                        // id={curNodeKey}
                      >
                        {renderChild({
                          parentType: curType,
                          jsonKey: 'items',
                          indexRoute: curIndexRoute,
                          keyRoute: curKeyRoute,
                          nodeKey: curNodeKey,
                          targetJsonSchema: arrayItemsDataObj,
                          isArrayItem: true,
                          arrIndex: arrIndex,
                        })}
                      </div>
                    </div>
                  );
                })}
            {!jsonView && enablePagination && curJsonData.length > pageSize && (
              <Pagination
                align="end"
                current={page}
                pageSize={pageSize}
                total={curJsonData.length}
                showSizeChanger={false}
                onChange={(page) => this.setState({ page })}
              />
            )}
            {jsonView && (
              <JsonView
                kind="array"
                jsonData={jsonStore.getJSONDataByKeyRoute(keyRoute)}
                readOnly={protectedTree(targetJsonSchema)}
                onChange={(value) =>
                  keyRoute
                    ? jsonStore.updateFormValueData(keyRoute, value)
                    : jsonStore.jsonChange(value)
                }
                maxLines={33}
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
  type: 'array',
  component: ArraySchema,
});

export default ArraySchema;
