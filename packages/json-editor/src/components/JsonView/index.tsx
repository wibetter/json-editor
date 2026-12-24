/*
 * 用 Ace 编辑 JSON 源码，保留当前草稿的格式并展示解析和结构校验错误。
 * 停输、失焦或卸载时提交有效数据，外部替换数据时同步更新草稿。
 */

import * as React from 'react';
import AceEditor from '../../../../../shared/AceEditor';
import { Tooltip } from 'antd';
import {
  AlignLeftOutlined,
  ApartmentOutlined,
  ExpandAltOutlined,
  ShrinkOutlined,
} from '@ant-design/icons';
import 'ace-builds/src-noconflict/mode-json';
import 'ace-builds/src-noconflict/theme-solarized_light';
import 'ace-builds/src-noconflict/theme-monokai';
import { AppearanceContext } from '../../../../../shared/EditorTheme';
import isEqual from 'lodash/isEqual';
import { sourcePosition } from '$utils/sourcePosition';
import { parseDraft, indentJson, foldRanges } from './jsonTools';
import './index.scss';

export interface JsonViewProps {
  jsonData?: any;
  readOnly?: boolean;
  maxLines?: number;
  /** 接收通过语法和结构检查的 JSON 值，编辑中的无效文本留在本地。 */
  onChange?: (data: any) => void;
  kind?: 'array' | 'object' | 'schema' | 'boolean' | 'number' | 'string';
  root?: boolean;
  /** 仅 json 字段启用悬浮操作，其他复用此组件的源码视图保持原样。 */
  tools?: boolean;
}

/**
 * 将数据格式化为 Ace 编辑器使用的两空格缩进 JSON 文本。只有 undefined 会使用空对象。
 */
function format(value: any) {
  return JSON.stringify(value === undefined ? {} : value, null, 2);
}

class JsonView extends React.PureComponent<
  JsonViewProps,
  { draft: string; error: string }
> {
  static contextType = AppearanceContext;
  declare context: React.ContextType<typeof AppearanceContext>;
  state = { draft: format(this.props.jsonData), error: '' };
  private ace?: AceEditor['editor'];
  private formatting = false;
  private offset?: number;
  private timer?: ReturnType<typeof setTimeout>;
  private pending?: string;
  private emitted: any;
  private hasEmitted = false;

  /**
   * 比较更新前后的外部值和只读状态。编辑器提交后的受控回显保留原来的文本与缩进。
   * 外部替换会撤销待提交的草稿，并重置校验提示。
   */
  componentDidUpdate(previous: JsonViewProps) {
    if (
      isEqual(previous.jsonData, this.props.jsonData) &&
      previous.kind === this.props.kind &&
      previous.readOnly === this.props.readOnly
    )
      return;
    const incoming = this.props.jsonData;
    const echo = this.emitted;
    if (
      previous.kind === this.props.kind &&
      !this.props.readOnly &&
      this.hasEmitted &&
      isEqual(incoming, echo)
    )
      return;
    clearTimeout(this.timer);
    this.pending = undefined;
    this.hasEmitted = false;
    this.offset = undefined;
    // 外部替换不沿用上个文档的折叠和历史撤销栈。
    this.ace?.session.unfold();
    this.setState({ draft: format(incoming), error: '' }, () =>
      this.ace?.session.getUndoManager().reset(),
    );
  }

  /**
   * 卸载前刷新待提交草稿。此时只向外通知有效数据，跳过组件状态更新。
   */
  componentWillUnmount() {
    this.flush(false);
  }

  /**
   * 取消计时器并解析最新一份待提交草稿。根据视图约定验证数组、对象或 Schema 的结构。
   * 合法数据通过 onChange 提交，非法草稿继续保留在编辑区。mounted 为 false 时跳过界面状态更新。
   */
  flush = (mounted = true) => {
    clearTimeout(this.timer);
    const draft = this.pending;
    this.pending = undefined;
    if (draft === undefined || this.props.readOnly) return;
    const { value, error, offset } = parseDraft(draft, this.props.kind);
    this.offset = offset;
    if (error) {
      if (mounted) this.setState({ error });
      return;
    }
    // 格式变化和撤销不重复通知同一笔内容；其他共享视图沿用原提交语义。
    if (
      this.props.tools &&
      isEqual(value, this.hasEmitted ? this.emitted : this.props.jsonData)
    ) {
      if (mounted) this.setState({ error: '' });
      return;
    }
    this.emitted = value;
    this.hasEmitted = true;
    if (mounted) this.setState({ error: '' });
    this.props.onChange?.(value);
  };

  /**
   * 逐次记录 Ace 返回的原始文本，让输入立即显示。用户停止输入 250 毫秒后解析最新文本。
   * 只读视图忽略输入事件。
   */
  edit = (draft: string) => {
    if (this.props.readOnly || this.formatting) return;
    this.offset = undefined;
    this.pending = draft;
    this.setState({ draft, error: '' });
    clearTimeout(this.timer);
    this.timer = setTimeout(this.flush, 250);
  };

  /** Ace 的单次 replace 放入独立撤销组。只更新原本就待提交的内容，不把格式化当成第二次编辑。 */
  private prettify = () => {
    const editor = this.ace;
    if (!editor || this.props.readOnly) return;
    const session = editor.session;
    const source = editor.getValue();
    const { error, offset } = parseDraft(source, this.props.kind);
    this.offset = offset;
    if (error) {
      this.setState({ error });
      return;
    }
    const draft = indentJson(source);
    if (draft === source) return;
    const Range = editor.getSelectionRange().constructor as any;
    const end = session.doc.indexToPosition(source.length, 0);
    session.unfold();
    session.markUndoGroup();
    this.formatting = true;
    try {
      session.replace(new Range(0, 0, end.row, end.column), draft);
    } finally {
      this.formatting = false;
      session.markUndoGroup();
    }
    if (this.pending !== undefined) this.pending = draft;
    this.setState({ draft, error: '' });
  };

  /** 只操作 Ace 会话的折叠信息，移除旧层级后再创建不重叠的范围，不修改文档文本。 */
  private fold = (level?: number) => {
    const editor = this.ace;
    if (!editor) return;
    const session = editor.session;
    session.unfold();
    if (!level) return;
    const source = editor.getValue();
    const { error, offset } = parseDraft(source, this.props.kind);
    if (error) {
      this.offset = offset;
      this.setState({ error });
      return;
    }
    const Range = editor.getSelectionRange().constructor as any;
    for (const range of foldRanges(source, level)) {
      const start = session.doc.indexToPosition(range.start, 0);
      const end = session.doc.indexToPosition(range.end, 0);
      session.addFold(
        '…',
        new Range(start.row, start.column, end.row, end.column),
      );
    }
  };

  /** 在可靠位置才允许跳转，展开包住错误的折叠块后滚动并聚焦。 */
  private locate = () => {
    if (!this.ace || this.offset === undefined) return;
    const pos = sourcePosition(this.ace.getValue(), this.offset);
    this.ace.session.unfold(pos);
    this.ace.gotoLine(pos.row + 1, pos.column, true);
    this.ace.focus();
  };

  /** 只渲染图标，悬停或键盘聚焦时提供操作名称。工具栏始终绑定当前字段的草稿。 */
  private renderTools() {
    // 操作始终绑定当前 Ace 实例。只读模式仅禁止修改草稿，仍可查看不同深度的结构。
    const actions = [
      {
        label: '格式化',
        Icon: AlignLeftOutlined,
        run: this.prettify,
        disabled: this.props.readOnly,
      },
      { label: '只看顶层', Icon: ShrinkOutlined, run: () => this.fold(1) },
      {
        label: '展开至第 2 层',
        Icon: ApartmentOutlined,
        run: () => this.fold(2),
      },
      { label: '全部展开', Icon: ExpandAltOutlined, run: () => this.fold() },
    ];
    // 鼠标点击时保持编辑区焦点，避免触发失焦提交。原生按钮仍可用 Tab、回车和空格操作。
    // 外层 span 承接禁用按钮的悬停事件，使只读时也能查看操作说明。
    return (
      <div
        className="je-json-tools"
        role="group"
        aria-label="JSON 操作"
        onMouseDown={(event) => event.preventDefault()}
      >
        {actions.map(({ label, Icon, run, disabled }) => (
          <Tooltip key={label} title={label} trigger={['hover', 'focus']}>
            <span>
              <button
                type="button"
                aria-label={label}
                disabled={disabled}
                onClick={run}
              >
                <Icon aria-hidden="true" />
              </button>
            </span>
          </Tooltip>
        ))}
      </div>
    );
  }

  /** 错误提示位于编辑区上方。操作栏相对 Ace 定位，校验失败时也不会遮住错误信息。 */
  render() {
    const { readOnly, maxLines, tools } = this.props;
    const { error, draft } = this.state;
    const editor = (
      <AceEditor
        onLoad={(editor) => {
          this.ace = editor;
        }}
        value={draft}
        className="json-view-ace"
        mode="json"
        theme={this.context.darkMode ? 'monokai' : 'solarized_light'}
        name="JSON_CODE_EDIT"
        fontSize={14}
        showPrintMargin={true}
        showGutter={true}
        highlightActiveLine={true}
        readOnly={readOnly}
        minLines={5}
        maxLines={maxLines || 33}
        width={'100%'}
        setOptions={{
          useWorker: false,
          showLineNumbers: true,
          tabSize: 2,
        }}
        onChange={this.edit}
        onBlur={() => this.flush()}
      />
    );
    return (
      <div className="json-view-box">
        {readOnly && !tools && <div className="readOnly-btn">[只读]</div>}
        {error && (
          <div className="warning-box code-area-item">
            <div className="warning-img">X</div>
            <div className="warning-text" role="alert">
              {tools && this.offset !== undefined ? (
                <button type="button" onClick={this.locate}>
                  {error} · {sourcePosition(draft, this.offset).label}
                </button>
              ) : (
                error
              )}
            </div>
          </div>
        )}
        {/* 操作栏与编辑器共用悬停区域，从源码移向图标时保持可见。 */}
        {tools ? (
          <div className="je-json-viewport">
            {this.renderTools()}
            {editor}
          </div>
        ) : (
          editor
        )}
      </div>
    );
  }
}

export default JsonView;
