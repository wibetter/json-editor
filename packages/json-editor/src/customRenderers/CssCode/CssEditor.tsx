import * as React from 'react';
import { Button, Modal, Tooltip } from 'antd';
import { ExpandAltOutlined } from '@ant-design/icons';
import type { CssObject } from '@wibetter/json-utils';
import AceEditor from '../../../../../shared/AceEditor';
import { AppearanceContext } from '../../../../../shared/EditorTheme';
import 'ace-builds/src-noconflict/mode-scss';
import 'ace-builds/src-noconflict/ext-language_tools';
import 'ace-builds/src-noconflict/theme-monokai';
import 'ace-builds/src-noconflict/theme-solarized_light';
import {
  cssErrorMessage,
  formatCustomCss,
  parseCustomCss,
} from '$utils/customCss';
import './index.scss';

const example = `/* 当前组件 */
root {
  color: #333;
}
/* 子元素 */
.title {
  font-weight: bold;
}`;

interface Props {
  source: string;
  readOnly: boolean;
  placeholder?: string;
  expanded: boolean;
  onExpandedChange: (expanded: boolean) => void;
  onChange: (styles: CssObject) => void;
}

let editorId = 0;

export default class CssEditor extends React.PureComponent<Props> {
  static contextType = AppearanceContext;
  declare context: React.ContextType<typeof AppearanceContext>;
  state = { draft: this.props.source, error: '' };
  private name = 'je-css-code-' + ++editorId;
  private pending?: string;
  private submitted?: string;

  /** 自己提交的对象回显时保留注释和缩进。外部修改或切换只读状态时重新载入。 */
  componentDidUpdate(previous: Props) {
    const { source, readOnly } = this.props;
    if (source === previous.source && readOnly === previous.readOnly) return;
    const echo = source === this.submitted && readOnly === previous.readOnly;
    this.submitted = undefined;
    if (!echo) {
      this.pending = undefined;
      this.setState({ draft: source, error: '' });
    }
  }

  componentWillUnmount() {
    this.pending = undefined;
  }

  /** Ace 替换选区时会先删除再插入，合并同一次操作，避免短暂写入空样式。 */
  edit = (draft: string) => {
    if (this.props.readOnly) return;
    if (this.pending === undefined) Promise.resolve().then(this.flush);
    this.pending = draft;
  };

  flush = () => {
    const draft = this.pending;
    this.pending = undefined;
    if (draft === undefined || this.props.readOnly) return;
    let styles: CssObject;
    try {
      styles = parseCustomCss(draft);
    } catch (error) {
      this.setState({ draft, error: cssErrorMessage(error) });
      return;
    }
    // MobX 的同步回显可能抢在 React 提交草稿之前。先让受控 Ace 收到最新文本，
    // 再通知外层，避免它用上一帧的 value 重写文档、移动光标并清空撤销记录。
    const previousSource = this.props.source;
    this.setState({ draft, error: '' }, () => {
      if (
        this.props.readOnly ||
        this.props.source !== previousSource ||
        this.pending !== undefined ||
        this.state.draft !== draft
      )
        return;
      const source = formatCustomCss(styles);
      if (source === previousSource) return;
      this.submitted = source;
      this.props.onChange(styles);
    });
  };

  private renderEditor(expanded: boolean) {
    const { placeholder, readOnly, onExpandedChange } = this.props;
    const { draft, error } = this.state;
    const action = readOnly ? '放大查看样式' : '放大编辑样式';
    return (
      <div className="je-css-code">
        <div className="je-css-code-area">
          <AceEditor
            name={this.name + (expanded ? '-dialog' : '')}
            mode="scss"
            theme={this.context.darkMode ? 'monokai' : 'solarized_light'}
            value={draft}
            placeholder={placeholder ?? example}
            readOnly={readOnly}
            width="100%"
            height={expanded ? 'min(460px, 65vh)' : '180px'}
            fontSize={14}
            lineHeight={20}
            scrollMargin={[8, 8, 0, 0]}
            onLoad={(editor) => editor.renderer.setPadding(12)}
            navigateToFileEnd={false}
            focus={expanded}
            showGutter={false}
            showPrintMargin={false}
            wrapEnabled
            enableBasicAutocompletion={!readOnly}
            enableLiveAutocompletion={!readOnly}
            setOptions={{
              useWorker: false,
              tabSize: 2,
              textInputAriaLabel: 'CSS 样式源码',
            }}
            onChange={this.edit}
            onBlur={this.flush}
          />
          {!expanded && (
            <Tooltip title={action}>
              <Button
                className="je-css-code-expand"
                size="small"
                icon={<ExpandAltOutlined />}
                aria-label={action}
                aria-haspopup="dialog"
                onClick={() => onExpandedChange(true)}
              />
            </Tooltip>
          )}
        </div>
        {error && <div role="alert">{error}</div>}
      </div>
    );
  }

  render() {
    return (
      <>
        {this.renderEditor(false)}
        {this.props.expanded && (
          <Modal
            open
            centered
            width={720}
            title={this.props.readOnly ? '查看样式' : '编辑样式'}
            footer={null}
            mask={{ closable: false }}
            onCancel={() => this.props.onExpandedChange(false)}
          >
            {this.renderEditor(true)}
          </Modal>
        )}
      </>
    );
  }
}
