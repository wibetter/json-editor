/*
 * 使用 Ace 编辑 JavaScript 草稿，通过 Acorn 检查语法，保留错误文本并仅提交通过校验的源码。
 */

import * as React from 'react';
import { parse } from 'acorn';
import AceEditor from '../../../../../shared/AceEditor';
import 'ace-builds/src-noconflict/mode-javascript';
import 'ace-builds/src-noconflict/theme-monokai';

interface CodeEditorProps {
  value: string;
  readOnly: boolean;
  isIgnoreWarn?: boolean;
  /** 提交通过语法检查且与外部值不同的 JavaScript 文本。 */
  onChange: (source: string) => void;
}

/** 只解析完整脚本。Acorn 的列号从 0 开始，提示中与行号一样从 1 开始。 */
function syntaxError(source: string): string {
  try {
    parse(source, { ecmaVersion: 'latest', sourceType: 'script' });
    return '';
  } catch (error) {
    if (!(error instanceof SyntaxError)) return '无法解析 JavaScript 源码';
    return error.message.replace(
      / \((\d+):(\d+)\)$/,
      (_, line, column) => `（第 ${line} 行，第 ${Number(column) + 1} 列）`,
    );
  }
}

export default class CodeEditor extends React.PureComponent<CodeEditorProps> {
  state = { draft: this.props.value, error: '' };
  private pending?: string;

  /** 外部源码或只读状态改变时撤销待提交内容，用新值重置草稿和错误提示。 */
  componentDidUpdate(previous: CodeEditorProps) {
    const { value, readOnly } = this.props;
    if (previous.value !== value || previous.readOnly !== readOnly) {
      this.pending = undefined;
      this.setState({ draft: value, error: '' });
    }
  }

  /** 丢弃待处理草稿，让已排队的校验任务在卸载后直接返回。 */
  componentWillUnmount() {
    this.pending = undefined;
  }

  /** Ace 替换选区时先删除再插入，等本次操作结束后再校验，避免提交中间值。 */
  edit = (draft: string) => {
    if (this.props.readOnly) return;
    if (this.pending === undefined) Promise.resolve().then(this.flush);
    this.pending = draft;
  };

  /** 消费最新草稿，保留语法错误用于提示，仅在校验成功且内容有变化时通知外部。 */
  flush = () => {
    const draft = this.pending;
    this.pending = undefined;
    if (draft === undefined || this.props.readOnly) return;
    const error = syntaxError(draft);
    this.setState({ draft, error });
    if (!error && draft !== this.props.value) this.props.onChange(draft);
  };

  /** 将草稿和只读状态传给 Ace，按配置展示语法错误，并在失焦时立即校验。 */
  render() {
    const { draft, error } = this.state;
    return (
      <>
        {!this.props.isIgnoreWarn && error && (
          <div className="warning-box code-area-item" role="alert">
            <div className="warning-img">X</div>
            <div className="warning-text">{error}</div>
          </div>
        )}
        <AceEditor
          className="code-area-item"
          value={draft}
          mode="javascript"
          theme="monokai"
          name="JS_CODE_EDIT"
          fontSize={14}
          showPrintMargin={true}
          showGutter={true}
          highlightActiveLine={true}
          readOnly={this.props.readOnly}
          minLines={5}
          maxLines={30}
          width="100%"
          onChange={this.edit}
          onBlur={this.flush}
          setOptions={{
            useWorker: false,
            showLineNumbers: true,
            tabSize: 2,
          }}
        />
      </>
    );
  }
}
