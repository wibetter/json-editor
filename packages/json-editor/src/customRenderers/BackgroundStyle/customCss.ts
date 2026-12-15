/*
 * 在可编辑的 CSS 文本与嵌套样式对象之间转换。
 * 用 PostCSS 读取声明、选择器和规则块，回显时按嵌套层级生成带缩进的 CSS。
 */

import parse from 'postcss/lib/parse';
import type { ChildNode } from 'postcss';

/** 叶节点是 CSS 声明值，选择器和带规则块的 @ 规则使用嵌套对象表示。 */
export interface CssObject {
  [key: string]: string | number | CssObject;
}

/**
 * 用 PostCSS 解析声明和嵌套规则。保留值中的分号、函数和 !important，遇到无法用对象
 * 表示的节点抛出异常，让调用方保留草稿。相同层级的同名键使用最后一次赋值。
 */
export function parseCustomCss(source: string): CssObject {
  /** 按层递归转换语法树。使用无原型对象保存原始属性名和选择器，注释不参与样式写回。 */
  function read(nodes: ChildNode[]) {
    const result: CssObject = Object.create(null);
    for (const node of nodes) {
      if (node.type === 'comment') continue;
      if (node.type === 'decl') {
        result[node.prop] = node.value + (node.important ? ' !important' : '');
      } else if (node.type === 'rule') {
        result[node.selector] = read(node.nodes);
      } else if (node.type === 'atrule' && node.nodes) {
        result['@' + node.name + (node.params ? ' ' + node.params : '')] = read(
          node.nodes,
        );
      } else {
        throw new Error('该规则无法保存为样式对象');
      }
    }
    return result;
  }
  const root = parse(source, { from: undefined });
  if (root.type !== 'root') throw new Error('请输入一组 CSS 规则');
  return read(root.nodes);
}

/** 将对象恢复成可编辑的 CSS。标量生成声明，嵌套对象生成规则块，每深入一层增加两个空格的缩进。 */
export function formatCustomCss(value: CssObject, indent = ''): string {
  return Object.entries(value || {})
    .map(([key, item]) => {
      if (item != null && typeof item === 'object') {
        return (
          indent +
          key +
          ' {\n' +
          formatCustomCss(item, indent + '  ') +
          '\n' +
          indent +
          '}'
        );
      }
      return indent + key + ': ' + item + ';';
    })
    .join('\n');
}
