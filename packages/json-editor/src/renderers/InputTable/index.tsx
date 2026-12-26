/*
 * 校验表格选择字段的列定义与候选行标识，提供搜索、键盘导航和清空操作。
 * 单选保存完整行对象，多选保存行对象数组，按原始类型区分不同的行标识。
 */

import * as React from 'react';
import { Input, Popover } from 'antd';
import {
  CheckOutlined,
  CloseCircleFilled,
  DownOutlined,
  SearchOutlined,
} from '@ant-design/icons';
import { getInputTableKey, objClone } from '@wibetter/json-utils';
import type { InputTableKey, InputTableOption } from '@wibetter/json-utils';
import isEqual from 'lodash/isEqual';
import { Field, useField } from '$components/Field';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps, JSONSchema } from '$types/index';
import './index.scss';

interface TableRow {
  key: InputTableKey;
  option: InputTableOption;
  cells: string[];
}

/** 保留键的原始类型，0 和 "0" 可以指向不同的行。设计器的默认选项也复用这里的配置校验。 */
function readTable(schema: JSONSchema) {
  const { columns, options = [] } = schema;
  const headers: string[] = [];
  const rows = new Map<InputTableKey, TableRow>();
  const table = { headers, rows, error: '' };

  if (
    !Array.isArray(columns) ||
    !columns.length ||
    columns.some((column) => typeof column?.name !== 'string' || !column.name)
  ) {
    return { ...table, error: '请配置展示列，并为每列填写字段名 name。' };
  }
  for (const column of columns)
    headers.push(String(column.label ?? column.name));
  if (!Array.isArray(options))
    return { ...table, error: '候选行须为对象数组。' };
  for (const [index, option] of options.entries()) {
    if (!option || typeof option !== 'object' || Array.isArray(option)) {
      return { ...table, error: `第 ${index + 1} 个候选行须为对象。` };
    }
    const key = getInputTableKey(option);
    if (key === undefined) {
      return {
        ...table,
        error: `第 ${index + 1} 行须提供 key、value 或 label 作为标识。`,
      };
    }
    if (rows.has(key)) {
      return {
        ...table,
        error: `第 ${index + 1} 行的标识重复：${JSON.stringify(key)}。`,
      };
    }
    rows.set(key, {
      key,
      option,
      cells: columns.map((column) => String(option[column.name] ?? '')),
    });
  }
  return table;
}

interface OptionsPanelProps {
  headers: string[];
  rows: Map<InputTableKey, TableRow>;
  selected: Set<InputTableKey>;
  multiple: boolean;
  showSearch: boolean;
  title: string;
  /** 传回选中的候选行，由字段按单选或多选规则更新数据。 */
  onSelect: (row: TableRow) => void;
  /** 关闭候选面板，并将焦点移回触发按钮。 */
  onCancel: () => void;
}

/** 展示可搜索的候选表格，按单元格内容筛选行，并标记已选项。 */
function OptionsPanel({
  headers,
  rows,
  selected,
  multiple,
  showSearch,
  title,
  onSelect,
  onCancel,
}: OptionsPanelProps) {
  const [query, setQuery] = React.useState('');
  const panel = React.useRef<HTMLDivElement>(null);
  const body = React.useRef<HTMLTableSectionElement>(null);
  const search = showSearch ? query.trim().toLowerCase() : '';
  const visible = Array.from(rows.values()).filter(
    (row) =>
      !search || row.cells.some((cell) => cell.toLowerCase().includes(search)),
  );

  /** 移动焦点时保持页面位置，仅滚动表格内容，使当前行避开固定表头。 */
  function focusOption(target?: HTMLElement | null) {
    // Popover 首次挂载时还在屏幕外等待定位，默认的 focus() 会把宿主页面滚到顶部。
    target?.focus({ preventScroll: true });
    if (!(target instanceof HTMLTableRowElement)) return;
    const viewport = target.closest('.je-input-table-scroll');
    if (!viewport) return;
    const rowRect = target.getBoundingClientRect();
    const bounds = viewport.getBoundingClientRect();
    const top =
      bounds.top + (viewport.querySelector('thead')?.offsetHeight ?? 0);
    if (rowRect.top < top) viewport.scrollTop += rowRect.top - top;
    else if (rowRect.bottom > bounds.bottom)
      viewport.scrollTop += rowRect.bottom - bounds.bottom;
  }

  // 打开时依次尝试聚焦搜索框、已选行、首行和面板本身。
  React.useEffect(() => {
    const target =
      panel.current?.querySelector<HTMLElement>(
        'input, tr[aria-selected="true"]',
      ) ??
      body.current?.rows[0] ??
      panel.current;
    focusOption(target);
  }, []);

  /** 跳过输入法组字过程，方向键移动焦点，回车选中行，Escape 或 Tab 关闭面板。 */
  function onKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229)
      return;
    const row = (event.target as HTMLElement).closest('tr');
    const index = row?.sectionRowIndex ?? -1;
    if (event.key === 'Tab') {
      onCancel();
      return;
    }
    if (event.key === 'Escape') {
      onCancel();
    } else if (event.key === 'Enter' && visible.length) {
      onSelect(visible[Math.max(index, 0)]);
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      const next =
        event.key === 'ArrowDown'
          ? index + 1
          : index < 0
            ? visible.length - 1
            : index - 1;
      focusOption(
        body.current?.rows[Math.max(0, Math.min(next, visible.length - 1))],
      );
    } else {
      return;
    }
    event.preventDefault();
    event.stopPropagation();
  }

  return (
    <div
      className="je-input-table-panel"
      role="dialog"
      aria-label={title}
      ref={panel}
      tabIndex={-1}
      onKeyDown={onKeyDown}
    >
      {showSearch && (
        <Input
          className="je-input-table-search"
          variant="borderless"
          prefix={<SearchOutlined />}
          aria-label="搜索选项"
          placeholder="搜索选项"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
      )}
      <div className="je-input-table-scroll">
        <table role="grid" aria-label={title} aria-multiselectable={multiple}>
          <thead>
            <tr>
              {headers.map((label, i) => (
                <th key={i} scope="col">
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody ref={body}>
            {visible.map((row) => (
              <tr
                key={JSON.stringify(row.key)}
                aria-selected={selected.has(row.key)}
                tabIndex={-1}
                onClick={() => onSelect(row)}
              >
                {row.cells.map((cell, i) => (
                  <td key={i}>
                    {cell}
                    {i === row.cells.length - 1 && selected.has(row.key) && (
                      <CheckOutlined
                        className="je-input-table-check"
                        aria-hidden="true"
                      />
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        {!visible.length && (
          <div role="status">{search ? '无匹配选项' : '暂无选项'}</div>
        )}
      </div>
    </div>
  );
}

/** 根据当前值生成按钮文字和选中标识，管理浮层、清空行为与配置错误提示。 */
function InputTable(props: BaseRendererProps) {
  const { value, save } = useField(props);
  const schema = props.targetJsonSchema;
  const { headers, rows, error } = readTable(schema);
  const [open, setOpen] = React.useState(false);
  const trigger = React.useRef<HTMLButtonElement>(null);
  const [popupWidth, setPopupWidth] = React.useState<number>();
  const multiple = schema.multiple === true;
  const selection: InputTableOption[] = multiple
    ? Array.isArray(value)
      ? value
      : []
    : getInputTableKey(value) === undefined
      ? []
      : [value];
  const selected = new Set<InputTableKey>();
  const labels: string[] = [];
  for (const option of selection) {
    const key = getInputTableKey(option);
    if (key === undefined) continue;
    selected.add(key);
    const row = rows.get(key)?.option ?? option;
    const display = [row.label, row.value, row.key].find(
      (item) => item != null && item !== '',
    );
    labels.push(String(display));
  }
  const hasValue = selected.size > 0;
  const canClear = hasValue && schema.allowClear !== false && !schema.readOnly;
  const title = schema.title || props.jsonKey || '表格选择';
  const label = hasValue ? labels.join('、') : schema.placeholder || '请选择';
  const disabled = Boolean(schema.readOnly || error);
  // 浮层挂在 portal 中。只在展开期间同步宽度，拖动宿主面板时也能对齐两边。
  React.useLayoutEffect(() => {
    const button = trigger.current;
    if (!open || !button) return;
    /** 用触发按钮的实际宽度更新浮层，使表格跟随宿主面板缩放。 */
    const measure = () => setPopupWidth(button.getBoundingClientRect().width);
    measure();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(button);
    return () => observer.disconnect();
  }, [open]);
  // 只读状态或表格配置错误生效后，关闭已经打开的选择面板。
  React.useEffect(() => {
    if (disabled) setOpen(false);
  }, [disabled]);

  /** 收起候选面板，将焦点交还触发按钮并保持页面滚动位置。 */
  function close() {
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }
  /** 多选时按行标识切换选中状态，单选时保存有变化的行并关闭面板。提交前复制数据。 */
  function select(row: TableRow) {
    if (multiple) {
      const next = selected.has(row.key)
        ? selection.filter((option) => getInputTableKey(option) !== row.key)
        : [...selection, row.option];
      save(objClone(next));
    } else {
      if (!isEqual(value, row.option)) save(objClone(row.option));
      close();
    }
  }
  // 表格选择与普通下拉框共用弹性布局。窄栏放不下标题和控件时，整行控件移到标题下方。
  return (
    <Field
      {...props}
      fieldClassName={
        props.schemaStore.pageScreen === 'wideScreen'
          ? 'je-input-table-field je-fluid-field'
          : 'je-input-table-field je-fluid-field two-col-element-warp'
      }
    >
      <div
        className={
          canClear
            ? 'je-input-table je-input-table-can-clear'
            : 'je-input-table'
        }
      >
        <Popover
          classNames={{
            root: 'je-input-table-popup',
            container: 'je-input-table-container',
          }}
          styles={{ root: { width: popupWidth } }}
          trigger="click"
          placement="bottomLeft"
          arrow={false}
          fresh
          open={open && !disabled}
          onOpenChange={(next) => setOpen(next && !disabled)}
          content={
            <>
              {open && !disabled && (
                <OptionsPanel
                  headers={headers}
                  rows={rows}
                  selected={selected}
                  multiple={multiple}
                  title={title}
                  showSearch={schema.showSearch !== false}
                  onSelect={select}
                  onCancel={close}
                />
              )}
            </>
          }
        >
          <button
            type="button"
            className="je-input-table-trigger"
            ref={trigger}
            disabled={disabled}
            aria-label={`${title}：${label}`}
            title={hasValue ? label : undefined}
            aria-haspopup="dialog"
            aria-expanded={open && !disabled}
          >
            <span
              className={
                hasValue ? 'je-input-table-value' : 'je-input-table-placeholder'
              }
            >
              {label}
            </span>
            <DownOutlined className="je-input-table-arrow" aria-hidden="true" />
          </button>
        </Popover>
        {canClear && (
          <button
            type="button"
            className="je-input-table-clear"
            aria-label={`清空${title}`}
            onClick={() => {
              save(multiple ? [] : '');
              close();
            }}
          >
            <CloseCircleFilled aria-hidden="true" />
          </button>
        )}
      </div>
      {error && (
        <div role="alert" className="je-input-table-error">
          {error}
        </div>
      )}
    </Field>
  );
}

registerRenderer({ type: 'input-table', component: InputTable });
