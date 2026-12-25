import * as React from 'react';
import { observer } from 'mobx-react';
import type { BaseRendererProps, JSONSchema } from '$types/index';
import { catchJsonDataByWebCache } from '$mixins/index';
import { buildStyle } from '$utils/index';
import { applyStyleRules, needsStyleSheet } from '$utils/fieldStyles';

type Props = React.PropsWithChildren<{
  schema: Pick<JSONSchema, 'style' | 'titleStyle' | 'contentStyle'>;
  restoreCache?: BaseRendererProps;
  id?: string;
  className?: string;
  as?: 'div' | 'span';
}>;

let nextScope = 0;
const useClientLayoutEffect =
  typeof document === 'undefined' ? React.useEffect : React.useLayoutEffect;

/**
 * 在子字段之前挂载，先恢复容器再恢复子项，避免旧对象快照覆盖子字段的草稿。
 * 路径改变时由 key 重新挂载，同一路径在 StrictMode 重放 effect 时只恢复一次。
 */
function RestoreFieldCache({ field }: { field: BaseRendererProps }) {
  const restoredStore = React.useRef<BaseRendererProps['jsonStore']>();
  useClientLayoutEffect(() => {
    if (restoredStore.current === field.jsonStore) return;
    restoredStore.current = field.jsonStore;
    catchJsonDataByWebCache.call({ props: field }, field.keyRoute);
  }, [field]);
  return null;
}

/** 复用字段原有的 DOM 层级。每次挂载独立分配作用域，不依赖可能重复或含特殊字符的字段名。 */
export default observer(function FieldRoot({
  schema,
  restoreCache,
  children,
  as: Tag = 'div',
  ...props
}: Props) {
  const { style, titleStyle, contentStyle } = schema;
  const [scope] = React.useState(() => String(++nextScope));
  const scoped =
    needsStyleSheet(style) ||
    needsStyleSheet(titleStyle) ||
    needsStyleSheet(contentStyle);

  useClientLayoutEffect(() => {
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
    >
      {restoreCache && (
        <RestoreFieldCache key={restoreCache.keyRoute} field={restoreCache} />
      )}
      {children}
    </Tag>
  );
});
