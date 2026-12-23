/**
 * 数组按绝对下标生成字段路径，按稳定 ID 维护行组件和展开选择。
 * 拖动、菜单和键盘共用 Store 写入入口，分页、焦点和动画只改变视图。
 */
import * as React from 'react';
import { toJS } from 'mobx';
import { Pagination, message } from 'antd';
import { DownOutlined, RightOutlined, UndoOutlined } from '@ant-design/icons';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import { listPage, rowIds } from '$utils/listPage';
import { rowSummary } from '$utils/panelSummary';
import {
  saveJSONEditorCache,
  getJSONEditorCache,
  invalidateArrayCache,
  remapArrayCollapse,
} from '$utils/webCache';
import { protectedTree } from '$utils/readOnly';
import JsonView from '$components/JsonView/index';
import PanelHeader, { PanelFieldTitle } from '$components/PanelHeader';
import { buildStyle } from '$utils/index';
import { catchJsonDataByWebCache } from '$mixins/index';
import { DragHandle, moveByKey, RowControls } from './RowControls';
import './index.scss';

interface ArraySchemaState {
  /** undefined 表示首次挂载时从缓存恢复，null 表示用户已主动收起所有行。 */
  activeRowId?: number | null;
  page: number;
  jsonView: boolean;
  isClosed: boolean;
  /** 只保存本次删除的恢复操作。宿主替换数组后，不允许把旧行插入新数据。 */
  undo?: { rows: any[]; restore: () => number | undefined };
}

class ArraySchema extends React.PureComponent<
  BaseRendererProps,
  ArraySchemaState
> {
  private panel = React.createRef<HTMLDivElement>();
  state: ArraySchemaState = { page: 1, jsonView: false, isClosed: false };

  /** 首次挂载先恢复字段草稿，再按缓存中的绝对下标定位到展开项所在页。 */
  componentWillMount() {
    catchJsonDataByWebCache.call(this);
    const { jsonStore, keyRoute } = this.props;
    const index = getJSONEditorCache(
      jsonStore,
      'collapse',
      'active:' + keyRoute,
    );
    if (Number.isInteger(index) && index >= 0)
      this.setState({ page: this.pageOf(index) });
  }

  /** 外层记录移动后 keyRoute 会变化，沿用字段缓存恢复约定，丢弃绑定旧路径的撤销动作。 */
  componentWillReceiveProps(nextProps: BaseRendererProps) {
    if (nextProps.keyRoute !== this.props.keyRoute) {
      catchJsonDataByWebCache.call(this, nextProps.keyRoute);
      this.setState({ undo: undefined });
    }
  }

  /** 受控替换后释放旧数组及其删除快照，避免长时间持有上一份文档的数据。 */
  componentDidUpdate() {
    const { jsonStore, keyRoute } = this.props;
    const { undo } = this.state;
    if (
      undo &&
      jsonStore.readField &&
      jsonStore.readField(keyRoute) !== undo.rows
    ) {
      this.setState({ undo: undefined });
    }
  }

  /** 复用 listPage 对无效页长的回退规则。未分页时所有记录都在第一页。 */
  private pageOf(index: number) {
    const { pageSize, enablePagination } = this.props.targetJsonSchema;
    const limit = listPage(0, 1, pageSize).pageSize;
    return enablePagination === false
      ? 1
      : Math.floor(Math.max(0, index) / limit) + 1;
  }

  /** 面板折叠与行展开独立缓存，点击标题不会重置选中项、页码或源码草稿。 */
  private setClosed(isClosed: boolean) {
    const { jsonStore, keyRoute } = this.props;
    saveJSONEditorCache(
      jsonStore,
      'collapse',
      'collapse:' + keyRoute,
      isClosed,
    );
    this.setState({ isClosed });
  }

  /** 缓存写入可跨挂载恢复的下标，当前渲染则按稳定 ID 判断，重复值不会一起被选中。 */
  private selectRow(rows: any[], index: number) {
    const { jsonStore, keyRoute } = this.props;
    saveJSONEditorCache(jsonStore, 'collapse', 'active:' + keyRoute, index);
    this.setState({ activeRowId: rowIds(rows)[index] ?? null });
  }

  /**
   * React 提交目标页之后只查当前面板的直接子行。新增或复制时选中首个可编辑文本，
   * 排序和删除后落在行标题，空列表回到新增按钮，避免聚焦已卸载的菜单或嵌套行。
   */
  private locate(rows: any[], index: number, edit = false) {
    const id = rowIds(rows)[index];
    this.setState({ page: this.pageOf(index) }, () => {
      const panel = this.panel.current;
      if (!panel) return;
      const row = panel.querySelector<HTMLElement>(
        `:scope > .array-content > .array-item[data-row-id="${id}"]`,
      );
      const input =
        edit &&
        row?.querySelector<HTMLInputElement>(
          '.array-item-content.open input:not(:disabled):not([readonly]):not([type=hidden]):not([role=combobox])',
        );
      if (
        input &&
        input.getClientRects().length &&
        getComputedStyle(input).visibility === 'visible'
      ) {
        input.focus();
        if (input.type === 'text') input.select();
        return;
      }
      const button =
        row?.querySelector<HTMLButtonElement>('.array-title-text') ??
        panel.querySelector<HTMLButtonElement>(
          ':scope > .je-panel-header > .array-add-child-btn',
        );
      button?.focus();
    });
  }

  /** 新增到末尾，复制到原行下一位。达到上限或 Store 拒绝写入时不移动焦点。 */
  private add(rows: any[], source?: number) {
    const { jsonStore, keyRoute, targetJsonSchema } = this.props;
    const max = targetJsonSchema['maximum-child'];
    if (max != null && max !== '' && rows.length >= max) {
      message.warning(`添加失败，最多可添加${max}个子项`);
      return;
    }
    const index = jsonStore.addArrayItem(keyRoute, source);
    if (index === undefined) return;
    this.setClosed(false);
    this.selectRow(rows, index);
    this.locate(rows, index, true);
  }

  /** 保留最少条数校验。删除当前选中项后收起详情，删除其他行则让选择跟随原行。 */
  private remove(rows: any[], index: number, active?: number | null) {
    const { jsonStore, keyRoute, targetJsonSchema } = this.props;
    const min = targetJsonSchema['minimum-child'];
    if (min && rows.length <= min) {
      message.warning(`删除失败，至少需要保留${min}个子项`);
      this.locate(rows, index);
      return;
    }
    const removed = rowIds(rows)[index];
    const restore = jsonStore.deleteArrayIndex(keyRoute, index);
    if (!restore) return;
    this.setState({
      undo: { rows, restore },
      activeRowId: removed === active ? null : active,
    });
    this.locate(rows, Math.min(index, rows.length - 1));
  }

  /** 撤销成功后回到恢复行。已经再次达到上限时保留提示，不替换或删除新添加的记录。 */
  private undoDelete(rows: any[]) {
    const undo = this.state.undo;
    if (undo?.rows !== rows) return;
    const index = undo.restore();
    if (index === undefined) {
      message.warning('当前数组无法恢复该项，请检查数量限制');
      return;
    }
    this.setState({ undo: undefined });
    this.selectRow(rows, index);
    this.locate(rows, index);
  }

  /**
   * 只测量本层同页的可见行。提交排序后按新旧纵坐标差播放位移动画，不改变实际布局。
   * 系统要求减少动画或浏览器不提供 Web Animations 时，直接显示最终顺序。
   */
  private move(rows: any[], from: number, to: number) {
    if (from === to || to < 0 || to >= rows.length) return;
    const { jsonStore, keyRoute } = this.props;
    const positions = new Map<HTMLElement, number>();
    if (
      this.pageOf(from) === this.pageOf(to) &&
      !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      this.panel.current
        ?.querySelectorAll<HTMLElement>(':scope > .array-content > .array-item')
        .forEach((row) => positions.set(row, row.offsetTop));
    }
    if (!jsonStore.moveArrayItem(keyRoute, from, to)) return;
    this.locate(rows, to);
    // 元素以稳定 ID 为 key，移动后可以复用原 DOM。已换页或已卸载的节点不参与动画。
    if (positions.size)
      requestAnimationFrame(() => {
        positions.forEach((top, row) => {
          if (!this.panel.current?.contains(row)) return;
          const dy = top - row.offsetTop;
          if (dy)
            row.animate?.(
              [{ transform: `translateY(${dy}px)` }, { transform: 'none' }],
              { duration: 180, easing: 'ease-out' },
            );
        });
      });
  }

  /** 源码可以整体替换数组，原有下标不能再代表同一行。先清理旧行草稿，再按根或字段路径提交。 */
  private saveSource = (value: any[]) => {
    const { keyRoute, jsonStore } = this.props;
    invalidateArrayCache(jsonStore, keyRoute, 0);
    remapArrayCollapse(jsonStore, keyRoute, () => undefined);
    if (keyRoute) jsonStore.updateFormValueData(keyRoute, value);
    else jsonStore.jsonChange(value);
  };

  /** 沿用分页、原始值读取和 Schema 样式约定。摘要只订阅实际展示的行内字段。 */
  render() {
    const {
      schemaStore,
      jsonStore,
      keyRoute,
      jsonKey,
      nodeKey,
      indexRoute,
      targetJsonSchema: schema,
      renderChild,
    } = this.props;
    const read = jsonStore.readField || jsonStore.getJSONDataByKeyRoute;
    const value = read(keyRoute);
    const rows: any[] = Array.isArray(value) ? value : [];
    const ids = rowIds(rows);
    const { page, start, end, pageSize } = listPage(
      rows.length,
      this.state.page,
      schema.pageSize,
      schema.enablePagination ?? true,
    );
    const items = schema.items;
    const readOnly = schema.readOnly;
    const isClosed =
      getJSONEditorCache(jsonStore, 'collapse', 'collapse:' + keyRoute) ??
      this.state.isClosed;
    const active =
      this.state.activeRowId === undefined
        ? ids[getJSONEditorCache(jsonStore, 'collapse', 'active:' + keyRoute)]
        : this.state.activeRowId;
    const showCode = schema.showCodeViewBtn ?? true;
    const jsonView = showCode && this.state.jsonView;
    const root = read('');

    // 整个面板折叠时跨页按原顺序取一项摘要，重复记录分别保留，不排序、不去重。
    const summary =
      isClosed &&
      schema.summaryField !== false &&
      schema.summaryFields !== false
        ? rows
            .map((_, index) => rowSummary(schema, rows, index, root, true))
            .filter(Boolean)
        : undefined;

    /** 源码模式不同时开放结构操作，避免新增时覆盖尚未通过校验的草稿。 */
    const toggleSource = () => {
      this.setClosed(false);
      this.setState({ jsonView: !jsonView, undo: undefined });
    };

    return (
      <div
        className={`je-array-field ${schemaStore?.pageScreen === 'wideScreen' ? 'wide-screen-element-warp' : 'mobile-screen-element-warp'}`}
        id={nodeKey}
        style={buildStyle(toJS(schema.style))}
      >
        {/* 数组标题与其他字段对齐，收起列表或切换源码时继续显示字段名和说明。 */}
        <PanelFieldTitle
          schema={schema}
          jsonKey={jsonKey}
          titleStyle={buildStyle(toJS(schema.titleStyle))}
          wideScreen={schemaStore?.pageScreen === 'wideScreen'}
        />
        <div
          ref={this.panel}
          className="array-schema-box content-item je-panel"
          style={buildStyle(toJS(schema.contentStyle))}
        >
          {/* 复用面板标题和摘要，源码按钮只切换视图，新增按钮同时定位到新行。 */}
          <PanelHeader
            schema={schema}
            count={rows.length}
            summary={summary}
            isClosed={isClosed}
            onToggle={() => this.setClosed(!isClosed)}
            jsonView={jsonView}
            onToggleSource={showCode ? toggleSource : undefined}
            onAdd={readOnly || jsonView ? undefined : () => this.add(rows)}
          />
          <div
            className={`array-content ${jsonView ? 'json-view-array' : ''} ${isClosed ? 'closed' : ''}`}
          >
            {/* 撤销提示独立于页码。切换源码、变为只读或整个数组被替换后隐藏。 */}
            {!readOnly && !jsonView && this.state.undo?.rows === rows && (
              <div className="je-array-undo" role="status">
                已删除一项
                <button
                  type="button"
                  className="je-action"
                  onClick={() => this.undoDelete(rows)}
                >
                  <UndoOutlined /> 撤销
                </button>
              </div>
            )}
            {!jsonView && !rows.length && (
              <div className="array-empty">暂无数据</div>
            )}
            {!jsonView &&
              rows.slice(start, end).map((_, offset) => {
                // 路径使用实时下标，节点使用稳定行标识。移动重复值和复杂子树时均保持唯一。
                const index = start + offset;
                const id = ids[index];
                const rowKey = `${nodeKey}-array-items-${id}`;
                const opened = active === id;
                const label = items.title || '数组项';
                const preview = rowSummary(schema, rows, index, root);
                const Arrow = opened ? DownOutlined : RightOutlined;
                const move = (to: number) => this.move(rows, index, to);
                return (
                  <div
                    className={`array-item ${opened ? 'is-selected' : ''}`}
                    key={rowKey}
                    data-row-id={id}
                    data-index={index}
                  >
                    {/* 只有标题和箭头切换展开，手柄与操作菜单各自拦截事件。只读行仍能展开查看。 */}
                    <div
                      className="array-item-header"
                      onClick={() => this.selectRow(rows, opened ? -1 : index)}
                    >
                      {!readOnly && rows.length > 1 && (
                        <DragHandle index={index} move={move} />
                      )}
                      <button
                        type="button"
                        className="je-action array-title-text"
                        aria-expanded={opened}
                        aria-label={`${label} 第${index + 1}行${preview ? ' ' + preview : ''}`}
                        title={preview || label}
                        onKeyDown={(event) => {
                          if (!readOnly && event.altKey)
                            moveByKey(event, index, move);
                        }}
                      >
                        <span className="je-row-index">{index + 1}</span>
                        <span className="je-row-preview">
                          {preview || label}
                        </span>
                      </button>
                      {!readOnly && (
                        <RowControls
                          index={index}
                          total={rows.length}
                          label={preview || label}
                          move={move}
                          copy={() => this.add(rows, index)}
                          remove={() => this.remove(rows, index, active)}
                        />
                      )}
                      <Arrow className="close-operate-btn" aria-hidden="true" />
                    </div>
                    {/* 保持原有递归渲染方式，收起时不卸载编辑器，表单草稿和子控件状态随行保留。 */}
                    <div
                      className={`array-item-content ${opened ? 'open' : 'closed'}`}
                    >
                      {renderChild({
                        parentType: schema.type,
                        jsonKey: 'items',
                        indexRoute: indexRoute ? `${indexRoute}-0` : '0',
                        keyRoute: keyRoute
                          ? `${keyRoute}-${index}`
                          : String(index),
                        nodeKey: rowKey,
                        targetJsonSchema: items,
                        isArrayItem: true,
                        arrIndex: index,
                      })}
                    </div>
                  </div>
                );
              })}
            {/* 分页只改变可见范围，源码仍读取整个数组。受保护的子字段继续禁止整段写入。 */}
            {!jsonView &&
              schema.enablePagination !== false &&
              rows.length > pageSize && (
                <Pagination
                  align="end"
                  current={page}
                  pageSize={pageSize}
                  total={rows.length}
                  showSizeChanger={false}
                  onChange={(page) => this.setState({ page })}
                />
              )}
            {jsonView && (
              <JsonView
                kind="array"
                jsonData={jsonStore.getJSONDataByKeyRoute(keyRoute)}
                readOnly={protectedTree(schema)}
                onChange={this.saveSource}
                maxLines={33}
              />
            )}
          </div>
        </div>
      </div>
    );
  }
}

registerRenderer({ type: 'array', component: ArraySchema });
export default ArraySchema;
