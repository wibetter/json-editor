import * as React from 'react';

class LoadBoundary extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };

  /**
   * 捕获异步控件加载或子树渲染失败，将错误边界切换到失败状态。
   */
  static getDerivedStateFromError() {
    return { failed: true };
  }

  /**
   * 根据错误边界状态展示控件子树或失败提示。
   */
  render() {
    return this.state.failed ? <span role="alert">控件加载失败，请刷新后重试。</span> : this.props.children;
  }
}

/**
 * 把异步模块加载函数包装成可直接使用的 React 控件。
 * load 解析出的 default 为实际控件。包装组件负责传递属性、显示加载提示，并将失败限制在当前控件。
 */
export function lazyControl<P extends object>(load: () => Promise<{ default: React.ComponentType<P> }>) {
  const Control = React.lazy(load);
  return (props: P) => (
    <LoadBoundary>
      <React.Suspense fallback={<span role="status">正在加载控件…</span>}>
        <Control {...props} />
      </React.Suspense>
    </LoadBoundary>
  );
}
