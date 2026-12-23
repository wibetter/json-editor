/**
 * 对象和数组共用一行标题。折叠摘要放在操作区下方，长文本不会挤走新增、源码和折叠按钮。
 * 这里仅负责展示，面板继续管理分页、折叠缓存及源码模式。
 */
import * as React from 'react';
import {
  DownOutlined,
  InfoCircleOutlined,
  PlusOutlined,
  RightOutlined,
} from '@ant-design/icons';
import { Tooltip } from 'antd';
import { truncate } from '@wibetter/json-utils';
import type { JSONSchema } from '$types/index';
// @ts-expect-error 构建时由 SVGR 将 SVG 转为 React 组件。
import CodeIcon from '$assets/img/code.svg';

interface PanelHeaderProps {
  /** 使用原字段定义合并业务标题、显式面板标题、说明及字段名。 */
  schema: JSONSchema;
  jsonKey?: string;
  titleStyle: React.CSSProperties;
  /** 数组传入总条数，空数组也要显示 0。对象不传此值。 */
  count?: number;
  summary?: string[];
  isClosed: boolean;
  onToggle: React.MouseEventHandler<HTMLElement>;
  jsonView: boolean;
  onToggleSource?: () => void;
  onAdd?: () => void;
}

/** 只在没有标题时回退到原来的类型名，避免重复显示「数据筛选 / 对象配置」。 */
export default function PanelHeader({
  schema,
  jsonKey,
  titleStyle,
  count,
  summary,
  isClosed,
  onToggle,
  jsonView,
  onToggleSource,
  onAdd,
}: PanelHeaderProps) {
  const { title, boxTitle, description, showKey } = schema;
  const array = count !== undefined;
  const label = title || boxTitle || (array ? '数组配置' : '对象配置');
  const caption =
    title && boxTitle && title !== boxTitle ? title + ' · ' + boxTitle : label;
  const Arrow = isClosed ? RightOutlined : DownOutlined;
  return (
    <>
      {/* 标题空白区域也可折叠。每个独立操作阻止冒泡，避免切换源码或添加时误折叠。 */}
      <div className="element-title je-panel-header" onClick={onToggle}>
        <span className="je-panel-kind" aria-hidden="true">
          {array ? '[]' : '{}'}
        </span>
        <span className="title-text" style={titleStyle} title={caption}>
          {caption}
          {showKey && jsonKey && (
            <span>（{truncate(jsonKey, { length: 15 })}）</span>
          )}
        </span>
        {/* 鼠标、键盘和触屏都能查看说明，不需要为了阅读帮助文字展开面板。 */}
        {description && (
          <Tooltip title={description} trigger={['hover', 'focus', 'click']}>
            <button
              type="button"
              className="je-action je-panel-info"
              aria-label={label + '说明'}
              aria-description={description}
              onClick={(event) => event.stopPropagation()}
            >
              <InfoCircleOutlined aria-hidden="true" />
            </button>
          </Tooltip>
        )}
        {array && <span className="je-panel-count">{count} 项</span>}
        {/* 仅传入新增处理函数的面板显示写操作，保留原按钮类名和可访问名称。 */}
        {onAdd && (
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
            新增
          </button>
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
              <CodeIcon
                className={jsonView ? 'info-icon active' : 'info-icon'}
              />
            </Tooltip>
          </button>
        )}
        {/* 原生按钮承接 Enter 和空格，复用鼠标点击标题时的折叠逻辑。 */}
        <button
          type="button"
          className="je-action je-collapse"
          aria-label={`${isClosed ? '展开' : '折叠'}${label}`}
          aria-expanded={!isClosed}
        >
          <Arrow className="close-operate-btn" aria-hidden="true" />
        </button>
      </div>
      {/* 每项按顺序独立显示，重复值仍各占一项。点击摘要与点击标题使用同一个缓存入口。 */}
      {isClosed && !!summary?.length && (
        <button
          type="button"
          className="je-action je-panel-summary"
          onClick={onToggle}
          aria-expanded={false}
        >
          {summary.map((part, index) => (
            <span key={index} title={part}>
              {part}
            </span>
          ))}
        </button>
      )}
    </>
  );
}
