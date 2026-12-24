/*
 * 为动作参数和条件提供文本、JSON 与公式输入。
 * 按光标或选区定位模板占位符，区分条件源码和参数模板，并限定公式试算的业务事件上下文。
 */

import * as React from 'react';
import { Button, Input, Select } from 'antd';
import type { TextAreaRef } from 'antd/es/input/TextArea';
import { FunctionOutlined } from '@ant-design/icons';
import {
  templateParts,
  trialContext,
  type FormulaOptions,
} from '../../formula';
import FormulaDialog from '$renderers/InputFormula/FormulaDialog';
import type { VariableRow } from '$renderers/InputFormula/variables';
import { ActionDraft, ValueDraft } from './draft';

interface ValueProps {
  label: string;
  value: ValueDraft;
  /** 回传参数草稿及其输入模式，由动作弹窗统一校验和保存。 */
  onChange: (value: ValueDraft) => void;
  variables: VariableRow[];
  eventName: string;
  formulaOptions?: FormulaOptions;
  typed?: boolean;
  formula?: boolean;
  rows?: number;
  placeholder?: string;
}

interface ValueState {
  editing?: { initial: string; start: number; end: number };
}

/** 复用公式编辑器处理纯条件和混合文本。试算只提供业务事件，不读取编辑器表单。 */
export default class ValueInput extends React.PureComponent<
  ValueProps,
  ValueState
> {
  state: ValueState = {};
  private input = React.createRef<TextAreaRef>();

  /** 单条公式可整体修改。在混合文本中定位光标所在的占位符，或在选区插入新变量。 */
  private openFormula = () => {
    const {
      formula,
      value: { source },
    } = this.props;
    if (formula) {
      this.setState({
        editing: { initial: source, start: 0, end: source.length },
      });
      return;
    }
    const area = this.input.current?.resizableTextArea?.textArea;
    const start = area?.selectionStart ?? source.length;
    const end = area?.selectionEnd ?? start;
    // 记录打开弹窗前的文本区间，公式确认后只替换这段，保留前后文字和其他变量。
    try {
      for (const part of templateParts(source)) {
        if (part.start <= start && end <= part.end) {
          this.setState({
            editing: { initial: part.source, start: part.start, end: part.end },
          });
          return;
        }
      }
    } catch {
      // 未闭合的占位符仍允许在选区插入公式。提交时显示完整错误位置。
    }
    this.setState({ editing: { initial: '', start, end } });
  };

  /** 在条件中保存裸公式，在参数中保存模板。取消或空白插入均不改动原有文本。 */
  private saveFormula = (code: string) => {
    const { editing } = this.state;
    const {
      formula,
      onChange,
      value: { source },
    } = this.props;
    if (!editing) return;
    const { initial, start, end } = editing;
    if (code || initial) {
      const text = formula || !code ? code : '${' + code + '}';
      onChange(
        ActionDraft.value(source.slice(0, start) + text + source.slice(end)),
      );
    }
    this.setState({ editing: undefined });
  };

  /** 仅 value 类型提供 JSON 切换，条件输入框始终按公式源码编辑。 */
  render() {
    const {
      label,
      value: { source, json },
      onChange,
      variables,
      eventName,
      typed,
      placeholder,
      rows,
    } = this.props;
    const { editing } = this.state;
    return (
      <div className="je-action-input">
        {typed && (
          <Select
            aria-label={label + '格式'}
            value={json ? 'json' : 'text'}
            options={[
              { value: 'text', label: '文本' },
              { value: 'json', label: 'JSON' },
            ]}
            onChange={(mode) => onChange({ source, json: mode === 'json' })}
          />
        )}
        <Input.TextArea
          ref={this.input}
          autoSize={{ minRows: rows ?? 1, maxRows: 6 }}
          aria-label={label}
          value={source}
          placeholder={
            json ? '请输入 JSON' : (placeholder ?? '请输入或选择公式')
          }
          onChange={(e) => onChange({ source: e.target.value, json })}
        />
        {!json && (
          <Button
            aria-label={label + '公式'}
            title="编辑公式"
            icon={<FunctionOutlined />}
            onClick={this.openFormula}
          />
        )}
        {editing && (
          <FormulaDialog
            initial={editing.initial}
            rows={variables}
            formulaOptions={this.props.formulaOptions}
            mode={this.props.formula ? 'expression' : 'template'}
            getContext={() =>
              trialContext(
                {
                  text: JSON.stringify(
                    { event: { type: eventName, data: {} } },
                    null,
                    2,
                  ),
                  sources: { event: '事件上下文' },
                },
                this.props.formulaOptions,
                { eventName },
              )
            }
            onSave={this.saveFormula}
            onCancel={() => this.setState({ editing: undefined })}
          />
        )}
      </div>
    );
  }
}
