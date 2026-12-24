import * as React from 'react';
import { Skeleton } from 'antd';

export type ControlPlaceholder = 'input' | 'panel';

/** 异步失败界面从当前字段读取重试方法。共享的懒加载实例不持有具体字段或表单数据。 */
const RetryContext = React.createContext<{
  retry: () => void;
  retries: number;
} | null>(null);

/** 模块加载失败时仅替换当前控件，按钮不会触发宿主表单提交。 */
function LoadFailure() {
  const action = React.useContext(RetryContext);
  if (!action) return null;
  return (
    <span role="alert">
      控件加载失败。
      <button type="button" onClick={action.retry}>
        重新加载
      </button>
      {action.retries >= 2 && '请保存已填写的数据后刷新页面。'}
    </span>
  );
}

/**
 * 每种控件共享一个 React.lazy 实例，首次展示时发起请求，多个字段可以复用同一请求。
 * 请求失败后丢弃对应实例，重试时只重建当前字段的视图，不重建表单 Store。
 */
export function lazyControl<P extends object>(
  load: () => Promise<{ default: React.ComponentType<P> }>,
  placeholder: ControlPlaceholder = 'panel',
): React.ComponentType<P> {
  let cached: React.LazyExoticComponent<React.ComponentType<P>> | undefined;

  /** 延迟创建懒加载实例。将加载失败直接转换成可重试界面，避免跨域脚本异常丢失类型。 */
  function getControl() {
    if (!cached) {
      cached = React.lazy(() =>
        Promise.resolve()
          .then(load)
          .catch(() => {
            cached = undefined;
            return { default: LoadFailure };
          }),
      );
    }
    return cached;
  }

  // 单行字段沿用输入框占位，面板字段使用多行骨架屏。两者均可在窄容器内收缩。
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

  /** 每个字段独立记录失败和重试次数。重试按钮禁止提交宿主表单。 */
  return class ControlBoundary extends React.Component<P> {
    state = { failed: false, retries: 0, Control: getControl() };

    /** 模块请求失败已在加载器内处理，这里只隔离组件自身的渲染异常。 */
    static getDerivedStateFromError() {
      return { failed: true };
    }

    /** 替换当前字段持有的失败实例，其余字段仍可独立重试或复用已恢复的模块。 */
    retry = () =>
      this.setState(({ retries }: typeof this.state) => ({
        Control: getControl(),
        retries: retries + 1,
      }));

    render() {
      if (this.state.failed)
        return <span role="alert">控件渲染失败，请检查配置。</span>;
      const Control = this.state.Control as React.ComponentType<P>;
      return (
        <RetryContext.Provider
          value={{ retry: this.retry, retries: this.state.retries }}
        >
          <React.Suspense fallback={fallback}>
            <Control {...this.props} />
          </React.Suspense>
        </RetryContext.Provider>
      );
    }
  };
}
