/*
 * 将代码字段绑定到表单数据，负责标题、只读状态、源码初值和编辑结果的保存。
 */

import * as React from 'react';
import { toJS } from 'mobx';
import { Tooltip } from 'antd';
import { InfoCircleOutlined } from '@ant-design/icons';
import { truncate } from '@wibetter/json-utils';
import { useField } from '$components/Field';
import { BaseRendererProps } from '$types/index';
import { buildStyle } from '$utils/index';
import CodeEditor from './CodeEditor';

/** 字段保存已通过语法校验的源码字符串，切换路径时丢弃旧字段的编辑草稿。 */
export default function CodeAreaFormSchema(props: BaseRendererProps) {
  const {
    schemaStore,
    jsonKey,
    nodeKey,
    keyRoute,
    targetJsonSchema: schema,
  } = props;
  const { pageScreen } = schemaStore;
  const { value, save } = useField(props);
  const source = value ?? '() => {}';
  const text =
    typeof source === 'string' ? source : JSON.stringify(source, null, 2);
  const wide = pageScreen === 'wideScreen';

  return (
    <div
      className={
        wide
          ? 'wide-screen-element-warp container-warp'
          : 'mobile-screen-element-warp'
      }
      id={nodeKey}
      style={buildStyle(toJS(schema.style))}
    >
      <div
        className="element-title"
        style={buildStyle(toJS(schema.titleStyle))}
      >
        <Tooltip title={wide ? schema.description : ''} placement="top">
          <span className="title-text" title={schema.title}>
            {schema.title}
            {schema.showKey && (
              <span>（{truncate(jsonKey || '', { length: 15 })}）</span>
            )}
          </span>
        </Tooltip>
        {pageScreen === 'mobileScreen' && schema.description && (
          <Tooltip title={schema.description} placement="top">
            <InfoCircleOutlined className="info-icon" />
          </Tooltip>
        )}
      </div>
      <div
        className="content-item"
        style={buildStyle(toJS(schema.contentStyle))}
      >
        <CodeEditor
          key={keyRoute}
          value={text}
          readOnly={props.isReadOnly || schema.readOnly || false}
          isIgnoreWarn={props.isIgnoreWarn}
          onChange={save}
        />
      </div>
    </div>
  );
}
