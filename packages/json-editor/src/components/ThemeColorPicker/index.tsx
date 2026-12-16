/*
 * 为颜色字段和复合样式控件提供主题色搜索、自定义取色与常用色管理。
 * 保留选中的 CSS 变量引用，按编辑器实例缓存常用色，并区分清除颜色与设为透明。
 */

import * as React from 'react';
import { Input, Popover, theme } from 'antd';
import { CloseOutlined, DownOutlined, SearchOutlined } from '@ant-design/icons';
import { MobXProviderContext } from 'mobx-react';
import { getJSONEditorCache, saveJSONEditorCache } from '$utils/webCache';
import { getCssVariableHex } from '$utils/colorHelper';
import { lazyControl } from '../../../../../shared/lazyControl';
import { palette } from './palette';
import './index.scss';

// 完整包同步包含取色器，轻量入口只在首次打开自定义面板时加载 react-color。
const CustomColor = lazyControl(
  () => import(/* webpackMode: "eager" */ './CustomColor'),
);

interface Props {
  /** 用作触发按钮的无障碍名称，并拼接成弹层标题。 */
  label: string;
  /** 字段中保存的 CSS 值，可能是主题变量引用、颜色字面量或 initial。 */
  value?: string;
  /** 选色时传递原始 CSS 值，清除时传入 undefined，由使用方决定字段的清除值。 */
  onChange: (color?: string) => void;
  disabled?: boolean;
  className?: string;
  /** 独立颜色字段使用下拉框外观，复合样式控件默认继续使用紧凑色块。 */
  showValue?: boolean;
  /** 紧凑型样式控件在面板内保留原有 CSS 颜色输入框。 */
  inputLabel?: string;
}

/**
 * 管理当前取色面板的常用颜色，使用 editorKey 隔离不同编辑器的缓存。
 * 面板每次挂载时读取一次缓存。关闭缓存后仍可在本次打开期间增删颜色，
 * 再次打开时从空列表开始。主题变量保留原始引用，便于换色后继续跟随。
 *
 * @returns recent 按最近使用顺序保存至多八个颜色字符串，update 负责置顶或移除。
 */
function useRecentColors() {
  const { JSONEditorStore: store } = React.useContext(MobXProviderContext);
  const key = store?.editorKey || 'json-editor';
  const mark = 'json-editor-recent-colors';
  const cache = store?.options?.cache !== false;
  const [recent, setRecent] = React.useState<string[]>(() => {
    // 兼容旧缓存或异常数据，只取字符串项，并限制首次渲染的色块数量。
    const saved = cache && getJSONEditorCache(key, mark);
    return Array.isArray(saved)
      ? saved.filter((item) => typeof item === 'string').slice(0, 8)
      : [];
  });
  /**
   * 按原始字符串去重，更新面板状态，并在允许缓存时交给编辑器安排持久化。
   * 即使两个主题变量当前显示相同颜色，也会分别保留，以免丢失各自的用途。
   *
   * @param color 要记录或移除的颜色字面量、关键字或 CSS 变量引用。
   * @param remove 为 true 时删除所有完全匹配的记录，否则将该颜色移到首位。
   */
  function update(color: string, remove = false) {
    const rest = recent.filter((item) => item !== color);
    const next = remove ? rest : [color, ...rest].slice(0, 8);
    setRecent(next);
    if (cache) saveJSONEditorCache(key, next, mark);
  }
  return { recent, update };
}

/**
 * 展示通用操作和可搜索的主题色板，将选中的 CSS 值传回面板。
 * 选中状态按变量引用匹配，搜索结果和提示可显示该变量在当前编辑器中的实际颜色。
 *
 * @param props.value 字段保存的原始值，用于标记当前选中的色块。
 * @param props.select 点击色块时传入 var() 引用或 transparent，清除时传入 undefined。
 * @param props.resolved 以 CSS 变量名为键的实色表，仅用于搜索和提示。
 * @returns 通用按钮、可选搜索框以及按原顺序排列的匹配色组。
 */
function ColorList({
  value,
  select,
  resolved,
}: {
  value?: string;
  select: Props['onChange'];
  resolved: Record<string, string>;
}) {
  const [searching, setSearching] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const keyword = query.trim().toLowerCase();
  // 在组名、行名、色块名、变量名和实色中做忽略大小写的匹配，再逐层移除空行和空组。
  // 复制筛选得到的行和组，避免修改其他面板复用的静态色板。
  const groups = palette
    .map((group) => ({
      ...group,
      rows: group.rows
        .map((row) => ({
          ...row,
          colors: row.colors.filter(([label, name]) =>
            [group.name, row.name, label, name, resolved[name]]
              .join(' ')
              .toLowerCase()
              .includes(keyword),
          ),
        }))
        .filter((row) => row.colors.length),
    }))
    .filter((group) => group.rows.length);

  return (
    <>
      <div className="je-color-row">
        <span>通用</span>
        <button
          type="button"
          className="je-color-swatch je-color-grid"
          aria-label="透明"
          title="透明"
          aria-pressed={value === 'transparent'}
          onClick={() => select('transparent')}
        />
        <button
          type="button"
          className="je-color-swatch je-color-empty"
          aria-label="清除颜色"
          title="清除颜色"
          onClick={() => select(undefined)}
        />
        <button
          type="button"
          className="je-color-search"
          aria-label="搜索颜色"
          aria-expanded={searching}
          onClick={() => {
            // 每次切换搜索框都重置筛选条件，收起后立即恢复完整色板。
            setSearching(!searching);
            setQuery('');
          }}
        >
          <SearchOutlined />
        </button>
      </div>
      {searching && (
        <Input
          autoFocus
          allowClear
          size="small"
          aria-label="搜索色值或名称"
          placeholder="搜索色值或名称"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      )}
      {!groups.length && <p role="status">未匹配到颜色</p>}
      {groups.map((group) => (
        <section key={group.name}>
          <h4>{group.name}</h4>
          {group.rows.map((row) => (
            <div className="je-color-row" key={row.name}>
              <span>{row.name}</span>
              <div className="je-color-options">
                {row.colors.map(([label, name]) => {
                  // 保存和展示都使用同一变量引用，主题变化时由 CSS 更新色块。
                  const color = 'var(' + name + ')';
                  const title = row.name + ' · ' + label;
                  return (
                    <button
                      key={name}
                      type="button"
                      className="je-color-swatch"
                      aria-label={title}
                      aria-pressed={value === color}
                      title={[title, resolved[name], color]
                        .filter(Boolean)
                        .join(' ')}
                      style={{ backgroundColor: color }}
                      onClick={() => select(color)}
                    />
                  );
                })}
              </div>
            </div>
          ))}
        </section>
      ))}
    </>
  );
}

/**
 * 协调主题色、自定义取色、手写 CSS 值和常用颜色四种输入来源。
 * 面板保留字段原值，仅在搜索、提示和初始化自定义取色器时读取变量的实际颜色。
 * 自定义取色的连续变化直接通知调用方，选色完成后再单独更新常用颜色。
 *
 * @param props.value 当前字段值，允许形如 var(--brand-color) 的主题引用。
 * @param props.label 当前字段的可读名称，用于标识对话框。
 * @param props.inputLabel 指定后在主题页也显示 CSS 输入框，供复合样式控件使用。
 * @param props.onChange 接收选定的 CSS 值或清除操作传入的 undefined。
 * @returns 当前打开期间使用的取色对话框，关闭后释放搜索和编辑状态。
 */
function ColorPanel({ value, label, inputLabel, onChange }: Props) {
  const panel = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    // 将键盘焦点移入弹层以接收 Escape，同时保持编辑器原来的滚动位置。
    panel.current?.focus({ preventScroll: true });
  }, []);
  const [custom, setCustom] = React.useState(false);
  const [editing, setEditing] = React.useState(false);
  const { recent, update } = useRecentColors();
  const [resolved, setResolved] = React.useState<Record<string, string>>({});
  const { token } = theme.useToken();
  // 挂载及主色变化时，从面板节点读取当前实例的变量，避免从根节点取值时漏掉局部主题。
  // 在浏览器绘制前更新搜索和提示所用的色值表，解析失败的变量以空字符串占位。
  React.useLayoutEffect(() => {
    const colors: Record<string, string> = {};
    for (const group of palette) {
      for (const row of group.rows) {
        for (const [, name] of row.colors) {
          colors[name] = getCssVariableHex(name, panel.current) || '';
        }
      }
    }
    setResolved(colors);
  }, [token.colorPrimary]);

  /**
   * 提交一次确定的选色并退出常用颜色编辑模式。
   * 选中透明色会记录 transparent，清除颜色只通知外层，不向列表写入空项。
   *
   * @param next 选中的原始 CSS 值。省略时由外层决定如何移除当前颜色设置。
   */
  function select(next?: string) {
    setEditing(false);
    if (next) update(next);
    onChange(next);
  }
  // 简单 var() 引用优先查色板，宿主自定义的变量再从面板读取。其余值直接交给取色器。
  const variable =
    typeof value === 'string' && value.match(/^var\(\s*(--[\w-]+)\s*\)$/)?.[1];
  const actual = variable
    ? resolved[variable] || getCssVariableHex(variable, panel.current)
    : value;
  return (
    <div
      ref={panel}
      role="dialog"
      tabIndex={-1}
      aria-label={label + '配色'}
      className="je-color-panel"
    >
      <div className="je-color-tabs">
        <button
          type="button"
          aria-pressed={!custom}
          onClick={() => setCustom(false)}
        >
          主题颜色
        </button>
        <button
          type="button"
          aria-pressed={custom}
          onClick={() => setCustom(true)}
        >
          自定义颜色
        </button>
      </div>
      <div className="je-color-scroll" key={String(custom)}>
        {custom ? (
          <CustomColor
            color={actual || undefined}
            onChange={onChange}
            onComplete={update}
          />
        ) : (
          <ColorList value={value} select={select} resolved={resolved} />
        )}
      </div>
      {(inputLabel || custom) && (
        <Input
          key={value}
          aria-label={inputLabel || 'CSS 颜色值'}
          placeholder="CSS 颜色"
          defaultValue={value || ''}
          // 让回车和移出焦点共用下方的提交逻辑，避免重复触发 onChange。
          onPressEnter={(e) => e.currentTarget.blur()}
          onBlur={(e) => {
            // 输入期间允许不完整的 CSS。失焦后提交有效值、清除空值，非法输入恢复到字段原值。
            const next = e.target.value.trim();
            if (next === (value || '')) return;
            if (!next || CSS.supports('color', next)) select(next || undefined);
            else e.target.value = value || '';
          }}
        />
      )}
      <div className="je-color-recent">
        <div>
          常用颜色
          {!!recent.length && (
            <button type="button" onClick={() => setEditing(!editing)}>
              {editing ? '完成' : '编辑'}
            </button>
          )}
        </div>
        {!recent.length && <small>点击上方颜色添加</small>}
        {recent.map((color) => (
          <button
            key={color}
            type="button"
            className="je-color-swatch je-color-grid"
            aria-label={(editing ? '移除' : '使用') + color}
            title={color}
            onClick={() => {
              // 编辑模式只删除记录，保留当前字段值。最后一项删除后同时退出编辑模式。
              if (editing) {
                update(color, true);
                if (recent.length === 1) setEditing(false);
              } else select(color);
            }}
          >
            <span style={{ backgroundColor: color }} />
            {editing && <CloseOutlined />}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * 为独立颜色字段和复合样式控件提供受控的颜色预览与取色入口。
 * 外层负责保存 value，本组件管理弹层可见性。空值和 initial 展示清除标记，
 * transparent 使用棋盘底纹。禁用时无法打开面板，也不会触发选色操作。
 *
 * @param props 字段颜色、变更回调、可访问名称、禁用状态和可选的样式及输入框配置。
 * @returns 带预览的按钮和点击打开的弹层，仅在可见时挂载 ColorPanel。
 */
export default function ThemeColorPicker(props: Props) {
  const { value, label, disabled, className, showValue } = props;
  const trigger = React.useRef<HTMLButtonElement>(null);
  const [open, setOpen] = React.useState(false);
  const visible = open && !disabled;
  const empty = !value || value === 'initial';
  // 两种外观共用同一个取色入口及预览。主题变量由浏览器解析，展示文字保留原始引用。
  const preview = (
    <span
      className={empty ? 'je-color-empty' : ''}
      style={{ backgroundColor: value }}
    />
  );
  return (
    <Popover
      trigger="click"
      arrow={false}
      placement="bottomLeft"
      rootClassName="je-color-popup"
      open={visible}
      onOpenChange={(next) => setOpen(next && !disabled)}
      fresh
      content={
        <div
          onKeyDown={(e) => {
            // 只关闭当前取色面板，把焦点送回触发按钮，避免外层对话框同时响应 Escape。
            if (e.key === 'Escape') {
              e.stopPropagation();
              setOpen(false);
              trigger.current?.focus();
            }
          }}
        >
          {visible && <ColorPanel {...props} />}
        </div>
      }
    >
      <button
        ref={trigger}
        type="button"
        className={`je-color-trigger ${showValue ? 'je-color-select' : 'je-color-grid'} ${className || ''}`}
        aria-label={label}
        title={value || label}
        aria-haspopup="dialog"
        aria-expanded={visible}
        disabled={disabled}
      >
        {showValue ? (
          <>
            {/* 整行是一个原生按钮，点击色块、文本或箭头均打开同一弹层，键盘只需聚焦一次。 */}
            <i className="je-color-grid" aria-hidden="true">
              {preview}
            </i>
            <span className="je-color-value">
              {empty ? '请选择颜色' : value}
            </span>
            <DownOutlined aria-hidden="true" />
          </>
        ) : (
          preview
        )}
      </button>
    </Popover>
  );
}
