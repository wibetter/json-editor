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
import { compileExpression } from '$utils/expression';
import { formulaGroups } from '$utils/formulaFunctions';
import type { VariableRow } from './variables';
import FormulaPreview from './FormulaPreview';

interface DialogProps {
  /** 打开弹窗时已提交的公式源码，用于初始化本次草稿。 */
  initial: string;
  rows: VariableRow[];
  required?: boolean;
  /** 展开试算时获取当前字段的数据作用域，调用时读取表单的最新值。 */
  getContext: () => object;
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
  result?: { text: string; failed: boolean };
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
  private editor = React.createRef<TextAreaRef>();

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
      if (draft.trim()) compileExpression(draft);
      else if (required) throw Error('请输入公式');
    } catch (e) {
      this.setState({ error: (e as Error).message });
      return;
    }
    onSave(draft.trim() ? draft : '');
  };

  /**
   * 每次展开都把当前作用域序列化为两空格缩进的 JSON，使试算输入成为独立的可编辑快照。
   * 收起面板时清除临时 JSON 和计算结果，再展开时重新读取表单。
   */
  private toggleTrial = () => {
    const context =
      this.state.context === undefined
        ? JSON.stringify(this.props.getContext(), null, 2)
        : undefined;
    this.setState({ context, result: undefined });
  };

  /**
   * 从最新的试算文本解析顶层 JSON 对象，再把该对象传给编译后的公式。
   * 公式可以返回对象、数组或标量。对象和数组用缩进 JSON 展示，标量转换为文本。
   * JSON 解析、公式编译或字段求值出错时，在试算区展示异常信息。
   */
  private runTrial = () => {
    const { context, draft } = this.state;
    try {
      const data = JSON.parse(context || '');
      if (!data || typeof data !== 'object' || Array.isArray(data))
        throw Error('上下文必须是 JSON 对象');
      const value = compileExpression(draft)(data);
      const text =
        typeof value === 'object'
          ? JSON.stringify(value, null, 2)
          : String(value);
      this.setState({ result: { text, failed: false } });
    } catch (e) {
      this.setState({ result: { text: (e as Error).message, failed: true } });
    }
  };

  /** 展开时显示独立的 JSON 上下文、运行入口和结果，区分计算结果与错误信息。 */
  private renderTrial() {
    const { context, result } = this.state;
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
              <Button
                type="primary"
                size="small"
                icon={<CaretRightOutlined />}
                onClick={this.runTrial}
              >
                运行
              </Button>
            </div>
            {result && (
              <output
                className={
                  'je-formula-trial-result' + (result.failed ? ' is-error' : '')
                }
              >
                <strong>{result.failed ? '试算失败：' : '结果：'}</strong>
                <span>{result.text}</span>
              </output>
            )}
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
    const groups = Object.entries(formulaGroups)
      .map(([group, items]) => ({
        group,
        items: Object.entries(items).filter(
          ([name]) => group.includes(search) || name.includes(search),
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
          {visibleRows.map(({ label, value, tag, depth }, index) => (
            <div key={index} style={{ paddingLeft: depth * 12 }}>
              {value ? (
                <button
                  type="button"
                  title={value}
                  onClick={() => this.insert(value)}
                >
                  {label}
                  {tag && <small>{tag}</small>}
                </button>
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
    const { draft, error } = this.state;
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
                {error}
              </p>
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
