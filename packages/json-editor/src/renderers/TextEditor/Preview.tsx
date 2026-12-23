import * as React from 'react';

const inlineTags = new Set([
  'strong',
  'b',
  'em',
  'i',
  'u',
  's',
  'del',
  'code',
  'sub',
  'sup',
]);
const blockTags = new Set(['p', 'div', 'li', 'blockquote', 'pre', 'tr']);

/** 只重建常用排版。链接保留文字，图片显示说明，不把原始节点、地址或事件属性挂到页面。 */
function previewNodes(parent: ParentNode): React.ReactNode {
  return Array.from(parent.childNodes, (node, key) => {
    if (node.nodeType === Node.TEXT_NODE) return node.textContent;
    if (node.nodeType !== Node.ELEMENT_NODE) return null;
    const element = node as HTMLElement;
    const tag = element.localName;
    if (tag === 'br') return <br key={key} />;
    if (tag === 'img') return element.getAttribute('alt') || '[图片]';
    const children = previewNodes(element);
    if (inlineTags.has(tag)) return React.createElement(tag, { key }, children);
    if (blockTags.has(tag)) return <div key={key}>{children}</div>;
    if (/^h[1-6]$/.test(tag))
      return (
        <div key={key}>
          <strong>{children}</strong>
        </div>
      );
    if (tag === 'span' && element.style) {
      const { color, fontWeight, fontStyle, textDecorationLine } =
        element.style;
      return (
        <span
          key={key}
          style={{ color, fontWeight, fontStyle, textDecorationLine }}
        >
          {children}
        </span>
      );
    }
    return <React.Fragment key={key}>{children}</React.Fragment>;
  });
}

/** 折叠时只解析当前 HTML，不创建 Braft 实例，也不改动编辑状态或表单值。 */
export default React.memo(function Preview({
  html,
  placeholder,
}: {
  html: string;
  placeholder?: string;
}) {
  const template = document.createElement('template');
  template.innerHTML = typeof html === 'string' ? html : '';
  const content = template.content;
  content
    .querySelectorAll('script, style, iframe, object, svg, math, template')
    .forEach((node) => node.remove());
  return (
    <div className="je-rich-preview">
      {content.textContent?.trim() || content.querySelector('img') ? (
        previewNodes(content)
      ) : (
        <span className="je-rich-placeholder">{placeholder || '暂无内容'}</span>
      )}
    </div>
  );
});
