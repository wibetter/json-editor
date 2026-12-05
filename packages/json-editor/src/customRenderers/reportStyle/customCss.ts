import parse from 'postcss/lib/parse';
import type { ChildNode } from 'postcss';

export interface CssObject {
  [key: string]: string | number | CssObject;
}

export function parseCustomCss(source: string): CssObject {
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
