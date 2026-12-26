/*
 * 为单个编辑器及其弹层提供一致的主题与挂载容器。
 * 将品牌色、主按钮色同步到 CSS 变量和组件库配置，未指定的配色跟随全局主题。
 */

import * as React from 'react';
import { createPortal } from 'react-dom';
import { ConfigProvider, message, theme as antdTheme } from 'antd';
import {
  brandVariables,
  generateColorPalette,
  getContrastRatio,
  getCssVariableHex,
  primaryButtonVariables,
  themeChangeEvent,
  toHexColor,
} from './colorHelper';

/** 字符串直接指定实例品牌色，对象允许分别指定品牌色与主按钮色。 */
export type EditorTheme =
  | string
  | {
      brandColor?: string;
      primaryButtonColor?: string;
    };

export interface EditorAppearance {
  theme?: EditorTheme;
  /** 仅对当前编辑器及其弹层启用暗黑模式。 */
  darkMode?: boolean;
}

// 通过 React 上下文向高级设置中的内嵌编辑器传递外观，避免写入 Schema 或 Store。
export const AppearanceContext = React.createContext<EditorAppearance>({});

// Store 只依赖文本提示，避免把组件库的类型依赖带入编辑器的公开声明。
export type EditorMessage = Record<
  'success' | 'warning' | 'error',
  (content: string, duration?: number) => void
>;

interface Props extends EditorAppearance {
  messageStore: { messageApi: EditorMessage };
  className?: string;
  children: React.ReactNode;
}

/**
 * 为当前编辑器及其弹层提供相同的主题，允许多个实例在同一页面独立配色。
 * 组件把局部变量同时应用到编辑器根节点和挂在 body 下的弹层容器，
 * 避免下拉框、取色面板等脱离原 DOM 层级后丢失主题或被滚动区域裁剪。
 *
 * @param props.theme 实例配色。有效的局部品牌色优先于全局品牌色，
 * 仅设置按钮色时，其余控件仍沿用全局配色。无效的颜色项会被忽略。
 * @param props.children 共享此实例主题的编辑器内容。
 * @returns 包含 Ant Design 主题上下文、编辑器根节点及可选弹层容器的组件树。
 */
export default function EditorThemeProvider({
  theme,
  darkMode,
  messageStore,
  children,
  className = 'json-editor-container',
}: Props) {
  // 让字段和 Store 的提示跟随当前实例的主题和弹层容器。
  const [messageApi, messageHolder] = message.useMessage();
  React.useEffect(() => {
    const previous = messageStore.messageApi;
    messageStore.messageApi = messageApi;
    return () => {
      messageStore.messageApi = previous;
    };
  }, [messageStore, messageApi]);

  const appearance = React.useMemo(
    () => ({ theme, darkMode }),
    [theme, darkMode],
  );
  const brand = toHexColor(
    typeof theme === 'string' ? theme : theme?.brandColor || '',
  );
  const button = toHexColor(
    (typeof theme === 'object' && theme?.primaryButtonColor) || '',
  );
  // 首次渲染从文档根元素读取品牌色，兼容编辑器挂载前已完成的全局换色。
  const [globalBrand, setGlobalBrand] = React.useState(() =>
    getCssVariableHex('--brand-color'),
  );
  React.useEffect(() => {
    /**
     * 从计算样式同步全局品牌色，供 Ant Design 生成依赖主色的样式。
     * 挂载后先补读一次，再响应全局样式变更。局部主题生效期间也保留最新的全局值，
     * 以便移除局部配置时立即恢复跟随。
     */
    const sync = () => setGlobalBrand(getCssVariableHex('--brand-color'));
    sync();
    document.addEventListener(themeChangeEvent, sync);
    // 卸载时只移除本实例的监听，保留同页其他编辑器的订阅。
    return () => document.removeEventListener(themeChangeEvent, sync);
  }, []);

  const primary = brand || globalBrand;
  // 深色品牌色在暗底上可能无法辨认。只调整界面文字与图标，保留用户设置的色值。
  const accent = React.useMemo(() => {
    if (!darkMode) return;
    const palette = generateColorPalette(primary || '#1890ff');
    return (
      palette
        ?.slice(0, 6)
        .reverse()
        .find((color) => (getContrastRatio(color, '#30343e') ?? 0) >= 4.5) ||
      '#f0f2f5'
    );
  }, [darkMode, primary]);
  // 只为有效的局部设置生成变量。未指定的部分交由 theme.scss 的引用和继承规则处理。
  const style = React.useMemo(
    () =>
      ({
        ...(brand && brandVariables(brand)),
        ...(button && primaryButtonVariables(button)),
        ...(accent && { '--je-accent': accent }),
      }) as React.CSSProperties,
    [brand, button, accent],
  );
  const scope = [
    brand && 'je-theme-brand',
    button && 'je-theme-button',
    darkMode && 'je-theme-dark',
  ]
    .filter(Boolean)
    .join(' ');
  // 受控开关由 false 切为 true 时复用挂载点，保留打开的弹层和输入草稿。
  const needsPortal = !!scope || darkMode !== undefined;
  const portal = React.useRef<HTMLDivElement>(null);
  /**
   * 为 Ant Design 弹层查找当前实例的挂载点。
   * 每次打开弹层时读取最新的 ref，避免回调捕获尚未挂载时的空值。
   *
   * @returns 已附加主题变量的容器，容器尚未就绪时暂用 document.body。
   */
  const getContainer = React.useCallback(
    () => portal.current || document.body,
    [],
  );
  // 通用控件依赖实际主色生成派生值。按钮直接引用 CSS 变量，单独换色时无需重算全局主色。
  const config = React.useMemo(
    () => ({
      ...(darkMode && { algorithm: antdTheme.darkAlgorithm }),
      token: {
        ...(primary && { colorPrimary: primary }),
        ...(darkMode && {
          colorBgContainer: '#1b1d22',
          colorBgElevated: '#252830',
          colorBorder: '#434853',
          colorPrimaryText: accent,
          colorLink: accent,
        }),
      },
      components: {
        Button: {
          colorPrimary: 'var(--color-button-primary)',
          colorPrimaryHover: 'var(--color-button-primary-hover)',
          colorPrimaryActive: 'var(--color-button-primary-active)',
          primaryColor: 'var(--color-button-primary-color)',
        },
      },
    }),
    [primary, darkMode, accent],
  );

  return (
    <ConfigProvider
      theme={config}
      getPopupContainer={needsPortal ? getContainer : undefined}
    >
      {messageHolder}
      {needsPortal &&
        typeof document !== 'undefined' &&
        createPortal(
          <div className={scope} style={style} ref={portal} />,
          document.body,
        )}
      <div
        className={scope ? className + ' ' + scope : className}
        style={style}
      >
        <AppearanceContext.Provider value={appearance}>
          {children}
        </AppearanceContext.Provider>
      </div>
    </ConfigProvider>
  );
}
