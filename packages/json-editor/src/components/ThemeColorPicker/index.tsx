import * as React from 'react';
import { Input, Popover, theme } from 'antd';
import { CloseOutlined, SearchOutlined } from '@ant-design/icons';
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
  label: string;
  value?: string;
  onChange: (color?: string) => void;
  disabled?: boolean;
  className?: string;
  /** 紧凑型样式控件在面板内保留原有 CSS 颜色输入框。 */
  inputLabel?: string;
}

function useRecentColors() {
  const { JSONEditorStore: store } = React.useContext(MobXProviderContext);
  const key = store?.editorKey || 'json-editor';
  const mark = 'json-editor-recent-colors';
  const cache = store?.options?.cache !== false;
  const [recent, setRecent] = React.useState<string[]>(() => {
    const saved = cache && getJSONEditorCache(key, mark);
    return Array.isArray(saved)
      ? saved.filter((item) => typeof item === 'string').slice(0, 8)
      : [];
  });
  function update(color: string, remove = false) {
    const rest = recent.filter((item) => item !== color);
    const next = remove ? rest : [color, ...rest].slice(0, 8);
    setRecent(next);
    if (cache) saveJSONEditorCache(key, next, mark);
  }
  return { recent, update };
}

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

function ColorPanel({ value, label, inputLabel, onChange }: Props) {
  const panel = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    panel.current?.focus({ preventScroll: true });
  }, []);
  const [custom, setCustom] = React.useState(false);
  const [editing, setEditing] = React.useState(false);
  const { recent, update } = useRecentColors();
  const [resolved, setResolved] = React.useState<Record<string, string>>({});
  const { token } = theme.useToken();
  // 在弹层挂载和主题切换后读取实际色值。搜索、提示、自定义取色器需要实色，JSON 保留变量。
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

  function select(next?: string) {
    setEditing(false);
    if (next) update(next);
    onChange(next);
  }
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
          onPressEnter={(e) => e.currentTarget.blur()}
          onBlur={(e) => {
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

export default function ThemeColorPicker(props: Props) {
  const { value, label, disabled, className } = props;
  const trigger = React.useRef<HTMLButtonElement>(null);
  const [open, setOpen] = React.useState(false);
  const visible = open && !disabled;
  const empty = !value || value === 'initial';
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
        className={'je-color-trigger je-color-grid ' + (className || '')}
        aria-label={label}
        title={value || label}
        aria-haspopup="dialog"
        aria-expanded={visible}
        disabled={disabled}
      >
        <span
          className={empty ? 'je-color-empty' : ''}
          style={{ backgroundColor: value }}
        />
      </button>
    </Popover>
  );
}
