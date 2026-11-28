import * as React from 'react';

class LoadBoundary extends React.Component<{ children: React.ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? <span role="alert">控件加载失败，请刷新后重试。</span> : this.props.children;
  }
}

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
