import * as React from 'react';
import AceEditor from 'react-ace';
import 'ace-builds/src-noconflict/mode-json';
import 'ace-builds/src-noconflict/theme-solarized_light'; // ace-builds
import isEqual from 'lodash/isEqual';
import './index.scss';

interface JsonViewProps {
  jsonData?: any;
  readOnly?: boolean;
  maxLines?: number;
  onChange?: (data: any) => void;
  kind?: 'array' | 'object' | 'schema';
  root?: boolean;
}

function format(value: any) {
  return JSON.stringify(value === undefined ? {} : value, null, 2);
}

class JsonView extends React.PureComponent<
  JsonViewProps,
  { draft: string; error: string }
> {
  state = { draft: format(this.props.jsonData), error: '' };
  private timer?: ReturnType<typeof setTimeout>;
  private pending?: string;
  private emitted: any;
  private hasEmitted = false;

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

  componentWillUnmount() {
    this.flush(false);
  }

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
      if (kind === 'schema' && typeof value.type !== 'string')
        throw new Error('Schema 缺少 type 字段');
    } catch (error) {
      if (mounted) this.setState({ error: (error as Error).message });
      return;
    }
    this.emitted = value;
    this.hasEmitted = true;
    if (mounted) this.setState({ error: '' });
    this.props.onChange?.(value);
  };

  edit = (draft: string) => {
    if (this.props.readOnly) return;
    this.pending = draft;
    this.setState({ draft });
    clearTimeout(this.timer);
    this.timer = setTimeout(this.flush, 250);
  };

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
          theme="solarized_light"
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
