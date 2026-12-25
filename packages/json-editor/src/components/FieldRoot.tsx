import * as React from 'react';
import { observer } from 'mobx-react';
import type { JSONSchema } from '$types/index';
import { buildStyle } from '$utils/index';
import { applyStyleRules, needsStyleSheet } from '$utils/fieldStyles';

type Props = React.PropsWithChildren<{
  schema: Pick<JSONSchema, 'style' | 'titleStyle' | 'contentStyle'>;
  id?: string;
  className?: string;
  as?: 'div' | 'span';
}>;

let nextScope = 0;
const useStyleEffect =
  typeof document === 'undefined' ? React.useEffect : React.useLayoutEffect;

/** 复用字段原有的 DOM 层级。每次挂载独立分配作用域，不依赖可能重复或含特殊字符的字段名。 */
export default observer(function FieldRoot({
  schema,
  as: Tag = 'div',
  ...props
}: Props) {
  const { style, titleStyle, contentStyle } = schema;
  const [scope] = React.useState(() => String(++nextScope));
  const scoped =
    needsStyleSheet(style) ||
    needsStyleSheet(titleStyle) ||
    needsStyleSheet(contentStyle);

  useStyleEffect(() => {
    if (!scoped) return;
    const node = document.createElement('style');
    document.head.appendChild(node);
    const sheet = node.sheet;
    if (sheet) {
      const base = `.json-editor-container [data-je-field="${scope}"]`;
      if (needsStyleSheet(style)) applyStyleRules(sheet, base, style);
      if (needsStyleSheet(titleStyle))
        applyStyleRules(sheet, base + ' > .element-title', titleStyle);
      if (needsStyleSheet(contentStyle))
        applyStyleRules(sheet, base + ' > .content-item', contentStyle);
    }
    return () => node.remove();
  }, [scoped, scope, style, titleStyle, contentStyle]);

  return (
    <Tag
      {...props}
      style={buildStyle(style)}
      data-je-field={scoped ? scope : undefined}
    />
  );
});
