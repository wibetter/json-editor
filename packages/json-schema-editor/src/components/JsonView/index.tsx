/*
 * 用 Ace 编辑 JSON 草稿，校验语法和根节点结构，并在停输、失焦或卸载时提交有效内容。
 */

import { schemaError } from '@wibetter/json-utils';
import { schemaRegistry } from '$core/registry';
import * as React from 'react';
import AceEditor from '../../../../../shared/AceEditor';
import 'ace-builds/src-noconflict/mode-json';
import 'ace-builds/src-noconflict/theme-solarized_light';
import 'ace-builds/src-noconflict/theme-monokai';
import { AppearanceContext } from '../../../../../shared/EditorTheme';
import isEqual from 'lodash/isEqual';
import './index.scss';

export interface JsonViewProps {
  jsonData?: any;
  readOnly?: boolean;
  maxLines?: number;
  /** 接收已解析且满足当前视图结构要求的 JSON 值。 */
  onChange?: (data: any) => void;
  kind?: 'array' | 'object' | 'schema';
  root?: boolean;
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
  private timer?: ReturnType<typeof setTimeout>;
  private pending?: string;
  private emitted: any;
  private hasEmitted = false;

  /**
   * 比较更新前后的外部值和只读状态。编辑器提交后的受控回显保留原来的文本与缩进。
   * 根视图比较回显时允许 Store 刷新 lastUpdateTime。外部替换会撤销待提交的草稿，并重置校验提示。
   */
  componentDidUpdate(previous: JsonViewProps) {
    if (
      isEqual(previous.jsonData, this.props.jsonData) &&
      previous.readOnly === this.props.readOnly
    )
      return;
    const incoming = this.props.jsonData;
    const echo =
      this.props.root &&
      incoming &&
      this.emitted &&
      typeof this.emitted === 'object'
        ? { ...this.emitted, lastUpdateTime: incoming.lastUpdateTime }
        : this.emitted;
    if (!this.props.readOnly && this.hasEmitted && isEqual(incoming, echo))
      return;
    clearTimeout(this.timer);
    this.pending = undefined;
    this.hasEmitted = false;
    this.setState({ draft: format(incoming), error: '' });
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
    let value;
    try {
      value = JSON.parse(draft);
      const kind = this.props.kind;
      if (kind === 'array' && !Array.isArray(value))
        throw new Error('请输入 JSON 数组');
      if (
        (kind === 'object' || kind === 'schema') &&
        (!value || typeof value !== 'object' || Array.isArray(value))
      )
        throw new Error('请输入 JSON 对象');
      if (kind === 'schema') {
        const error = schemaError(
          value,
          '$',
          (type) => !!schemaRegistry.get(type),
        );
        if (error) throw new Error(error);
      }
    } catch (error) {
      if (mounted) this.setState({ error: (error as Error).message });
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
    if (this.props.readOnly) return;
    this.pending = draft;
    this.setState({ draft });
    clearTimeout(this.timer);
    this.timer = setTimeout(this.flush, 250);
  };

  /**
   * 将本地草稿作为 Ace 的受控值，展示解析错误。失焦时立即刷新待提交内容。
   */
  render() {
    const { readOnly, maxLines } = this.props;
    const { error, draft } = this.state;
    return (
      <div className="json-view-box">
        {readOnly && <div className="readOnly-btn">[只读]</div>}
        {error && (
          <div className="warning-box code-area-item">
            <div className="warning-img">X</div>
            <div className="warning-text">{error}</div>
          </div>
        )}
        <AceEditor
          key="json_area_ace"
          value={draft}
          // value={hasProperties(curJSONDataTemp) ? curJSONDataTemp : curJsonData}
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
          maxLines={maxLines || 10}
          width={'100%'}
          setOptions={{
            useWorker: false,
            showLineNumbers: true,
            tabSize: 2,
          }}
          onChange={this.edit}
          onBlur={() => this.flush()}
        />
      </div>
    );
  }
}

export default JsonView;
