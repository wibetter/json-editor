/*
 * 管理公式弹窗的源码草稿、函数与变量搜索、光标插入和高亮预览。
 * 试算使用独立的 JSON 上下文，确认时检查必填项和公式语法后提交源码。
 */

import * as React from 'react';
import { Button, Input, Modal } from 'antd';
import {
  DownOutlined,
  ExperimentOutlined,
  CaretRightOutlined,
  UpOutlined,
} from '@ant-design/icons';
import type { TextAreaRef } from 'antd/es/input/TextArea';
import {
  compileExpression,
  formulaGroups,
  type FormulaOptions,
  type FormulaMode,
} from '../../formula';
import type { VariableRow } from './variables';
import { jsonOffset, sourcePosition } from '$utils/sourcePosition';
import FormulaPreview from './FormulaPreview';

interface DialogProps {
  /** 打开弹窗时已提交的公式源码，用于初始化本次草稿。 */
  initial: string;
  rows: VariableRow[];
  required?: boolean;
  formulaOptions?: FormulaOptions;
  mode?: FormulaMode;
  /** 展开试算时获取当前字段的数据作用域，调用时读取表单的最新值。 */
  getContext: () => { text: string; sources: Record<string, string> };
  /** 将通过必填与编译检查的公式源码交给字段保存。 */
  onSave: (source: string) => void;
  /** 放弃本次编辑和试算，保留字段先前的公式。 */
  onCancel: () => void;
}

interface DialogState {
  draft: string;
  functionFilter: string;
  variableFilter: string;
  /** undefined 表示试算收起。空字符串表示用户已清空试算输入。 */
  context?: string;
  /** 最近一次运行的显示文本，failed 用来区分结果和错误。 */
  result?: {
    text: string;
    failed: boolean;
    offset?: number;
    context?: boolean;
  };
  inspected?: string;
  saveOffset?: number;
  /** 点击确认后得到的保存校验错误，显示在公式源码输入框下方。 */
  error: string;
}

/** 每次打开都从已提交的公式创建草稿。搜索词、试算上下文及错误提示只属于本次弹窗。 */
export default class FormulaDialog extends React.PureComponent<
  DialogProps,
  DialogState
> {
  state: DialogState = {
    draft: this.props.initial,
    functionFilter: '',
    variableFilter: '',
    error: '',
  };

  // 保留 Ant Design 文本域的引用，便于在侧栏点选后操作原生输入框的选区。
  private contextEditor = React.createRef<TextAreaRef>();
  private snapshot?: ReturnType<DialogProps['getContext']>;
  private editor = React.createRef<TextAreaRef>();

  /** 切换实例能力后保留源码，清除属于旧函数目录和数据的结果。 */
  componentDidUpdate(previous: DialogProps) {
    if (previous.formulaOptions !== this.props.formulaOptions) {
      this.snapshot = undefined;
      this.setState({
        error: '',
        result: undefined,
        context: undefined,
        inspected: undefined,
      });
    }
  }

  /** 手动输入和侧栏插入共用此入口。源码改变后清空上一次保存错误及试算结果。 */
  private edit(source: string) {
    this.setState({ draft: source, error: '', result: undefined });
  }

  /**
   * textarea 在侧栏获得焦点后仍保留选区。替换选区后，函数将光标放进括号，
   * 变量将光标放在路径末尾，因此连续点击函数与变量即可组成 SUM(user.id)。
   * setRangeText 只更新原生输入框，随后把编辑后的完整文本写回 draft 以同步受控值。
   */
  private insert(text: string, isFunction = false) {
    const input = this.editor.current?.resizableTextArea?.textArea;
    if (!input) return;
    const start = input.selectionStart;
    input.setRangeText(text, start, input.selectionEnd, 'end');
    const caret = start + text.length - (isFunction ? 1 : 0);
    input.focus();
    input.setSelectionRange(caret, caret);
    this.edit(input.value);
  }

  /**
   * 保存阶段只编译草稿，检查语法和支持的调用形式。公式可以引用宿主稍后才提供的变量。
   * 空白文本视作空值，必填字段保留弹窗并提示输入。非空公式按用户输入的原样提交。
   */
  private save = () => {
    const { draft } = this.state;
    const { required, onSave } = this.props;
    try {
      if (draft.trim())
        compileExpression(draft, this.props.formulaOptions, this.props.mode);
      else if (required) throw Error('请输入公式');
    } catch (e) {
      this.setState({
        error: (e as Error).message,
        saveOffset: (e as any).offset,
        result: undefined,
      });
      return;
    }
    onSave(draft.trim() ? draft : '');
  };

  /**
   * 每次展开都把当前作用域序列化为两空格缩进的 JSON，使试算输入成为独立的可编辑快照。
   * 收起面板时清除临时 JSON 和计算结果，再展开时重新读取表单。
   */
  private toggleTrial = () => {
    if (this.state.context === undefined) this.refresh();
    else
      this.setState({
        context: undefined,
        result: undefined,
        inspected: undefined,
      });
  };

  /** 只有用户主动重读才替换本次快照；修改 JSON 仅改变弹窗内的试算文本。 */
  private refresh = () => {
    try {
      this.snapshot = this.props.getContext();
      this.setState({ context: this.snapshot.text, result: undefined });
    } catch (error) {
      this.setState({
        result: {
          failed: true,
          text: '试算上下文错误：' + (error as Error).message,
        },
      });
    }
  };

  /** 分阶段区分 JSON、编译和求值异常，不将运行时错误误标为源码位置。 */
  private runTrial = () => {
    const { context = '', draft } = this.state;
    let stage = '上下文 JSON 错误';
    try {
      const data = JSON.parse(context);
      if (!data || typeof data !== 'object' || Array.isArray(data)) {
        this.setState({
          result: { text: '上下文必须是 JSON 对象', failed: true },
        });
        return;
      }
      stage = '公式语法错误';
      const evaluate = compileExpression(
        draft,
        this.props.formulaOptions,
        this.props.mode,
      );
      stage = '求值错误';
      const value = evaluate(data);
      this.setState({
        result: {
          text:
            typeof value === 'object'
              ? JSON.stringify(value, null, 2)
              : String(value),
          failed: false,
        },
      });
    } catch (error: any) {
      const isContext = stage === '上下文 JSON 错误';
      this.setState({
        result: {
          text: stage + '：' + error.message,
          failed: true,
          context: isContext,
          offset: isContext ? jsonOffset(error, context) : error.offset,
        },
      });
    }
  };

  /** 按可靠偏移选择错误字符。保留 textarea 自身滚动和弹窗滚动，长行使用浏览器原生选区定位。 */
  private feedback(text: string, offset?: number, context = false) {
    if (offset === undefined) return text;
    const position = sourcePosition(
      context ? this.state.context! : this.state.draft,
      offset,
    );
    return (
      <button
        type="button"
        className="je-formula-jump"
        onClick={() => {
          const input = (context ? this.contextEditor : this.editor).current
            ?.resizableTextArea?.textArea;
          if (!input) return;
          input.focus();
          input.setSelectionRange(offset, offset + 1);
          input.scrollTop = Math.max(
            0,
            position.row * parseFloat(getComputedStyle(input).lineHeight) -
              input.clientHeight / 2,
          );
          input.scrollIntoView({ block: 'nearest' });
        }}
      >
        {text} · {position.label}
      </button>
    );
  }

  /** 仅访问自有属性。分别比较所查看的路径，修改其他变量不会改变该变量的来源标记。 */
  private inspect() {
    const { inspected, context } = this.state;
    if (!inspected || context === undefined || !this.snapshot) return null;
    const keys = inspected.replace(/\[(\d+)\]/g, '.$1').split('.');
    const read = (text: string) =>
      keys.reduce(
        (obj, key) =>
          obj != null && Object.prototype.hasOwnProperty.call(obj, key)
            ? obj[key]
            : undefined,
        JSON.parse(text),
      );
    try {
      const value = read(context);
      const changed =
        JSON.stringify(value) !== JSON.stringify(read(this.snapshot.text));
      const type =
        value === undefined
          ? '缺失'
          : value === null
            ? 'null'
            : Array.isArray(value)
              ? 'array'
              : typeof value;
      const from = changed
        ? '手改试算数据'
        : (this.snapshot.sources[keys[0]] ?? '未提供');
      return (
        <div className="je-formula-value-info">
          {inspected} · {type} · {from}
          <pre>{JSON.stringify(value, null, 2) ?? '缺失'}</pre>
        </div>
      );
    } catch {
      return <p>请先修正试算 JSON</p>;
    }
  }

  /** 展开时显示独立的 JSON 上下文、运行入口和结果，区分计算结果与错误信息。 */
  private renderTrial() {
    const { context } = this.state;
    const isOpen = context !== undefined;
    return (
      <div className="je-formula-trial">
        <div className="je-formula-trial-header">
          <ExperimentOutlined aria-hidden="true" />
          <Button
            type="text"
            size="small"
            aria-expanded={isOpen}
            onClick={this.toggleTrial}
          >
            {isOpen ? '收起试算' : '展开试算'}
            {isOpen ? <UpOutlined /> : <DownOutlined />}
          </Button>
        </div>
        {isOpen && (
          <div className="je-formula-trial-content">
            <label className="je-formula-trial-label">
              <span>试算上下文（JSON）</span>
              <Input.TextArea
                ref={this.contextEditor}
                className="je-formula-context"
                rows={5}
                wrap="off"
                spellCheck={false}
                value={context}
                onChange={(e) =>
                  this.setState({ context: e.target.value, result: undefined })
                }
              />
            </label>
            <div className="je-formula-trial-actions">
              <Button size="small" onClick={this.refresh}>
                重新读取表单
              </Button>
              <Button
                type="primary"
                size="small"
                icon={<CaretRightOutlined />}
                onClick={this.runTrial}
              >
                运行
              </Button>
            </div>
          </div>
        )}
      </div>
    );
  }

  /** 按组名或函数名筛选目录，点击函数时在草稿光标处插入调用模板。 */
  private renderFunctions() {
    const { functionFilter } = this.state;
    // 内置函数使用大写名称。命中分类名称时保留该组全部函数，命中函数名称时保留搜索结果。
    const search = functionFilter.trim().toUpperCase();
    const functions = this.props.formulaOptions?.functions;
    const extensions = Object.fromEntries(
      Object.entries(functions ?? {}).map(([name, item]) => [
        name,
        { parameters: item.parameters ?? '' },
      ]),
    );
    const groups = Object.entries({ ...formulaGroups, 实例函数: extensions })
      .map(([group, items]) => ({
        group,
        items: Object.entries(items).filter(
          ([name]) =>
            group.includes(search) || name.toUpperCase().includes(search),
        ),
      }))
      .filter(({ items }) => items.length);

    return (
      <section className="je-formula-panel">
        <h3>函数</h3>
        <Input
          aria-label="搜索函数"
          placeholder="搜索函数"
          value={functionFilter}
          onChange={(e) => this.setState({ functionFilter: e.target.value })}
        />
        <div className="je-formula-list">
          {/* 搜索前后使用不同的详情节点，确保进入搜索时展开匹配组，清空搜索后回到默认分组。 */}
          {groups.map(({ group, items }, index) => (
            <details
              key={group + (search ? '-search' : '')}
              open={!!search || index === 0}
            >
              <summary>{group}</summary>
              {items.map(([name, { parameters }]) => (
                <button
                  type="button"
                  key={name}
                  title={name + '(' + parameters + ')'}
                  onClick={() => this.insert(name + '()', true)}
                >
                  {name}
                </button>
              ))}
            </details>
          ))}
          {!groups.length && <p>没有匹配的函数</p>}
        </div>
      </section>
    );
  }

  /** 根据名称、路径或类型标签筛选变量，保留原有层级并插入变量的完整路径。 */
  private renderVariables() {
    const { rows } = this.props;
    const { variableFilter } = this.state;
    // searchPath 包含祖先分组名称，因此搜索分组也能命中组内变量。
    // 列表中的缩进和标签来自目录，插入源码时使用完整 value。
    const term = variableFilter.trim().toLowerCase();
    const visibleRows = rows.filter((row) =>
      [row.searchPath, row.value, row.tag].some((text) =>
        text?.toLowerCase().includes(term),
      ),
    );
    return (
      <section className="je-formula-panel">
        <h3>变量</h3>
        <Input
          aria-label="搜索变量"
          placeholder="搜索名称或路径"
          value={variableFilter}
          onChange={(e) => this.setState({ variableFilter: e.target.value })}
        />
        <div className="je-formula-list">
          {this.inspect()}
          {visibleRows.map(({ label, value, tag, depth }, index) => (
            <div key={index} style={{ paddingLeft: depth * 12 }}>
              {value ? (
                <div className="je-formula-variable">
                  <button
                    type="button"
                    title={value}
                    onClick={() => this.insert(value)}
                  >
                    {label}
                    {tag && <small>{tag}</small>}
                  </button>
                  {/* 查看不调用插入逻辑，保留公式原来的光标和选区。 */}
                  <button
                    type="button"
                    aria-label={'查看值 ' + value}
                    onClick={() => {
                      if (this.state.context === undefined) this.refresh();
                      this.setState({ inspected: value });
                    }}
                  >
                    查看值
                  </button>
                </div>
              ) : (
                <strong>{label}</strong>
              )}
            </div>
          ))}
          {!visibleRows.length && (
            <p>{rows.length ? '没有匹配的变量' : '暂无可用变量'}</p>
          )}
        </div>
      </section>
    );
  }

  /** 在弹窗中组合函数与变量侧栏、源码草稿、实时预览及试算面板。 */
  render() {
    const { onCancel, rows } = this.props;
    const { draft, error, result } = this.state;
    return (
      <Modal
        open
        className="je-formula-modal"
        title="公式编辑器"
        width={1080}
        onCancel={onCancel}
        onOk={this.save}
        okText="确认"
        cancelText="取消"
      >
        <div className="je-formula-dialog">
          {this.renderFunctions()}
          <section className="je-formula-panel je-formula-body">
            <h3>公式</h3>
            <Input.TextArea
              className="je-formula-source"
              aria-label="公式源码"
              ref={this.editor}
              value={draft}
              spellCheck={false}
              status={error ? 'error' : undefined}
              placeholder="输入公式，或选择函数和变量"
              onChange={(e) => this.edit(e.target.value)}
            />
            {error && (
              <p role="alert" className="je-formula-error">
                {this.feedback(error, this.state.saveOffset)}
              </p>
            )}
            {/* 结果紧跟源码，长对象折叠展示，避免把上下文和运行按钮挤出屏幕。 */}
            {!error && (
              <output
                aria-live="polite"
                className={
                  'je-formula-trial-result' +
                  (result?.failed ? ' is-error' : '')
                }
              >
                {!result ? (
                  '待试算，请运行公式'
                ) : (
                  <>
                    <strong>{result.failed ? '试算失败：' : '结果：'}</strong>
                    {result.failed ? (
                      this.feedback(result.text, result.offset, result.context)
                    ) : result.text.length > 180 ? (
                      <details>
                        <summary>展开完整结果</summary>
                        <pre>{result.text}</pre>
                      </details>
                    ) : (
                      <span>{result.text}</span>
                    )}
                  </>
                )}
              </output>
            )}
            {draft && (
              <div aria-label="公式预览" className="je-formula-preview">
                <FormulaPreview source={draft} rows={rows} />
              </div>
            )}
            {this.renderTrial()}
          </section>
          {this.renderVariables()}
        </div>
      </Modal>
    );
  }
}
