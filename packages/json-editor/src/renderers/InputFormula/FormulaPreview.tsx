/*
 * 将公式源码分成普通文本、函数和变量片段，供表单与弹窗共用。
 * 按完整变量路径显示可读标签，保留引号内的文字、运算符和空白。
 */

import * as React from 'react';
import type { VariableRow } from './variables';

interface PreviewProps {
  source: string;
  rows: VariableRow[];
}

/**
 * 根据公式原文和变量目录生成高亮片段，供字段预览和弹窗草稿预览共用。
 * 先将引号内的文本当作一个匹配单元，再识别类似 user.id 或 rows[0].price 的完整路径。
 * 用 React 文本节点输出片段，因此公式原文和变量标签中的尖括号会作为普通字符展示。
 */
export default class FormulaPreview extends React.PureComponent<PreviewProps> {
  /** 逐段匹配函数名和变量路径，将已知路径替换为可读标签，保留其他源码片段。 */
  render() {
    const { source, rows } = this.props;
    const labels = new Map(rows.map((row) => [row.value, row.displayPath]));
    const token =
      /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[$_\p{ID_Start}][$\p{ID_Continue}]*(?:\.[$_\p{ID_Start}][$\p{ID_Continue}]*|\[\d+\])*/gu;
    const parts: React.ReactNode[] = [];
    // 保留相邻匹配之间的原文，包括空白、数字和运算符。最后再补上末尾的未匹配文本。
    let end = 0;
    let match: RegExpExecArray | null;
    while ((match = token.exec(source))) {
      const [word] = match;
      parts.push(source.slice(end, match.index));
      end = token.lastIndex;
      // 名称后紧跟左括号时按函数高亮。其余片段只在完整路径与目录一致时替换为标签。
      if (/^[$_\p{ID_Start}]/u.test(word) && /^\s*\(/.test(source.slice(end))) {
        parts.push(
          <b className="je-formula-function" key={end}>
            {word}
          </b>,
        );
      } else if (labels.has(word)) {
        parts.push(
          <span className="je-formula-token" title={word} key={end}>
            {labels.get(word)}
          </span>,
        );
      } else {
        parts.push(word);
      }
    }
    return (
      <>
        {parts}
        {source.slice(end)}
      </>
    );
  }
}
