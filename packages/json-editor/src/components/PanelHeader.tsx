/**
 * 对象和数组共用字段标题、折叠操作和摘要。分组对象将操作按钮直接放在字段标题行。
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

interface PanelFieldTitleProps {
  /** 外层标题读取字段名、说明和 titleStyle，不受面板内部的 boxTitle 影响。 */
  schema: JSONSchema;
  jsonKey?: string;
  titleStyle: React.CSSProperties;
  wideScreen: boolean;
}

/**
 * 与其他表单字段相同，element-title 和 content-item 必须是同级元素。
 * 宽屏在左侧标题上悬停查看说明，窄屏在标题右侧显示可聚焦的信息图标。
 */
export function PanelFieldTitle(props: PanelFieldTitleProps) {
  return (
    <div className="element-title" style={props.titleStyle}>
      <FieldLabel {...props} />
    </div>
  );
}

function FieldLabel({ schema, jsonKey, wideScreen }: PanelFieldTitleProps) {
  const { title, description, showKey } = schema;
  return (
    <>
      <Tooltip title={wideScreen ? description : ''} placement="top">
        <span className="title-text" title={title}>
          {title}
          {showKey && jsonKey && (
            <span>（{truncate(jsonKey, { length: 15 })}）</span>
          )}
        </span>
      </Tooltip>
      {!wideScreen && description && (
        <Tooltip
          title={description}
          placement="top"
          trigger={['hover', 'focus', 'click']}
        >
          <InfoCircleOutlined
            className="info-icon"
            tabIndex={0}
            aria-label={description}
            onClick={
              schema.grouped ? (event) => event.stopPropagation() : undefined
            }
          />
        </Tooltip>
      )}
    </>
  );
}

interface PanelHeaderProps {
  /** 面板使用 boxTitle，按钮的可访问名称仍优先使用业务标题，便于区分同类型字段。 */
  schema: JSONSchema;
  /** 分组对象直接在字段标题行呈现操作按钮，省略类型标识和 boxTitle。 */
  fieldTitle?: Omit<PanelFieldTitleProps, 'schema'>;
  /** 数组传入总条数，空数组也要显示 0。对象不传此值。 */
  count?: number;
  summary?: string[];
  isClosed: boolean;
  onToggle: React.MouseEventHandler<HTMLElement>;
  jsonView: boolean;
  onToggleSource?: () => void;
  onAdd?: () => void;
}

/** 未设置 boxTitle 时沿用原有类型标题，显式空字符串允许只显示类型标识和按钮。 */
export default function PanelHeader({
  schema,
  fieldTitle,
  count,
  summary,
  isClosed,
  onToggle,
  jsonView,
  onToggleSource,
  onAdd,
}: PanelHeaderProps) {
  const array = count !== undefined;
  const defaultTitle = array ? '数组配置' : '对象配置';
  const caption = schema.boxTitle ?? defaultTitle;
  const label = schema.title || caption || defaultTitle;
  const Arrow = isClosed ? RightOutlined : DownOutlined;
  return (
    <>
      {/* 标题空白区域也可折叠。每个独立操作阻止冒泡，避免切换源码或添加时误折叠。 */}
      <div
        className="element-title je-panel-header"
        style={fieldTitle?.titleStyle}
        onClick={onToggle}
      >
        {fieldTitle ? (
          <FieldLabel schema={schema} {...fieldTitle} />
        ) : (
          <>
            <span className="je-panel-kind" aria-hidden="true">
              {array ? '[]' : '{}'}
            </span>
            <span className="title-text" title={caption}>
              {caption}
            </span>
          </>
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
          <Tooltip title={jsonView ? '关闭源码模式' : '开启源码模式'}>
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
              <CodeIcon
                className={jsonView ? 'info-icon active' : 'info-icon'}
              />
            </button>
          </Tooltip>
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
