import * as React from 'react';
import { createPortal } from 'react-dom';
import { ConfigProvider } from 'antd';
import {
  brandVariables,
  getCssVariableHex,
  primaryButtonVariables,
  themeChangeEvent,
  toHexColor,
} from '$utils/colorHelper';

export type EditorTheme =
  | string
  | {
      brandColor?: string;
      primaryButtonColor?: string;
    };

interface Props {
  theme?: EditorTheme;
  children: React.ReactNode;
}

/** 局部主题不改动文档根节点。弹层仍挂在 body 下，避免被滚动容器裁剪。 */
export default function EditorThemeProvider({ theme, children }: Props) {
  const brand = toHexColor(
    typeof theme === 'string' ? theme : theme?.brandColor || '',
  );
  const button = toHexColor(
    (typeof theme === 'object' && theme?.primaryButtonColor) || '',
  );
  const [globalBrand, setGlobalBrand] = React.useState(() =>
    getCssVariableHex('--brand-color'),
  );
  React.useEffect(() => {
    const sync = () => setGlobalBrand(getCssVariableHex('--brand-color'));
    sync();
    document.addEventListener(themeChangeEvent, sync);
    return () => document.removeEventListener(themeChangeEvent, sync);
  }, []);

  const style = React.useMemo(
    () =>
      ({
        ...(brand && brandVariables(brand)),
        ...(button && primaryButtonVariables(button)),
      }) as React.CSSProperties,
    [brand, button],
  );
  const scope = [brand && 'je-theme-brand', button && 'je-theme-button']
    .filter(Boolean)
    .join(' ');
  const portal = React.useRef<HTMLDivElement>(null);
  const getContainer = React.useCallback(
    () => portal.current || document.body,
    [],
  );
  const primary = brand || globalBrand;
  const config = React.useMemo(
    () => ({
      token: primary ? { colorPrimary: primary } : {},
      components: {
        Button: {
          colorPrimary: 'var(--color-button-primary)',
          colorPrimaryHover: 'var(--color-button-primary-hover)',
          colorPrimaryActive: 'var(--color-button-primary-active)',
          primaryColor: 'var(--color-button-primary-color)',
        },
      },
    }),
    [primary],
  );

  return (
    <ConfigProvider
      theme={config}
      getPopupContainer={scope ? getContainer : undefined}
    >
      {scope &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className={scope} style={style} ref={portal} />,
          document.body,
        )}
      <div
        className={
          scope ? 'json-editor-container ' + scope : 'json-editor-container'
        }
        style={style}
      >
        {children}
      </div>
    </ConfigProvider>
  );
}
