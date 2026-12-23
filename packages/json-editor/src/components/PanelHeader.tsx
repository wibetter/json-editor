import * as React from 'react';
import { DownOutlined, PlusOutlined, RightOutlined } from '@ant-design/icons';
import { Tooltip } from 'antd';
// @ts-expect-error 构建时由 SVGR 将 SVG 转为 React 组件。
import CodeIcon from '$assets/img/code.svg';

interface PanelHeaderProps {
  boxTitle: string;
  title?: string;
  isClosed: boolean;
  onToggle: React.MouseEventHandler<HTMLDivElement>;
  jsonView: boolean;
  onToggleSource?: () => void;
  onAdd?: () => void;
}

/** 对象和数组共用标题栏。可选操作排在折叠按钮之前，点击标题空白处也能切换面板。 */
export default function PanelHeader({
  boxTitle,
  title,
  isClosed,
  onToggle,
  jsonView,
  onToggleSource,
  onAdd,
}: PanelHeaderProps) {
  const label = title || boxTitle;
  const Arrow = isClosed ? RightOutlined : DownOutlined;
  return (
    <div className="element-title je-panel-header" onClick={onToggle}>
      <span className="title-text" title={boxTitle}>
        {boxTitle}
      </span>
      {onAdd && (
        <Tooltip title="添加数据项">
          <button
            type="button"
            className="je-action array-add-child-btn"
            aria-label={`添加${label}项`}
            onClick={(event) => {
              event.stopPropagation();
              onAdd();
            }}
          >
            <PlusOutlined aria-hidden="true" />
          </button>
        </Tooltip>
      )}
      {onToggleSource && (
        <button
          type="button"
          className="je-action display-source-btn"
          aria-pressed={jsonView}
          aria-label={`${jsonView ? '关闭' : '开启'}${label}源码`}
          onClick={(event) => {
            event.stopPropagation();
            onToggleSource();
          }}
        >
          <Tooltip title={jsonView ? '关闭源码模式' : '开启源码模式'}>
            <CodeIcon className={jsonView ? 'info-icon active' : 'info-icon'} />
          </Tooltip>
        </button>
      )}
      <button
        type="button"
        className="je-action je-collapse"
        aria-label={`${isClosed ? '展开' : '折叠'}${label}`}
        aria-expanded={!isClosed}
      >
        <Arrow className="close-operate-btn" aria-hidden="true" />
      </button>
    </div>
  );
}
