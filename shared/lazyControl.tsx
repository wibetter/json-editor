import * as React from 'react';
import { Skeleton } from 'antd';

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

export type ControlPlaceholder = 'input' | 'panel';

/** 首次渲染时加载控件，模块就绪后透传属性，失败时只替换当前控件。 */
export function lazyControl<P extends object>(
  load: () => Promise<{ default: React.ComponentType<P> }>,
  placeholder: ControlPlaceholder = 'panel',
) {
  const Control = React.lazy(load);
  // 在当前编辑器的主题下渲染。单行占位允许缩窄，避免默认最小宽度撑开表格列。
  const fallback = (
    <div
      role="status"
      aria-label="正在加载控件"
      aria-busy="true"
      style={{ width: '100%', minWidth: 0, padding: '4px 0' }}
    >
      {placeholder === 'input' ? (
        <Skeleton.Input active block style={{ minWidth: 0 }} />
      ) : (
        <Skeleton active title={false} paragraph={{ rows: 3 }} />
      )}
    </div>
  );
  return (props: P) => (
    <LoadBoundary>
      <React.Suspense fallback={fallback}>
        <Control {...props} />
      </React.Suspense>
    </LoadBoundary>
  );
}
