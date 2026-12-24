/*
 * 将 json 字段接入公共 JSON 源码编辑器，按路径读取现有数据并回退到字段默认值。
 * 传递只读状态，将解析后的有效数据写回当前字段。
 */

import * as React from 'react';
// import { inject, observer } from 'mobx-react';
import { toJS } from 'mobx';
import { BaseRendererProps } from '$types/index';
import { Tooltip } from 'antd';
import JsonView from '$components/JsonView/lazy';
import { InfoCircleOutlined } from '@ant-design/icons';
import { truncate } from '@wibetter/json-utils';
import { buildStyle } from '$utils/index';
import { catchJsonDataByWebCache } from '$mixins/index';

class JsonFormSchema extends React.PureComponent<BaseRendererProps> {
  /** 将源码编辑器解析出的有效 JSON 值按路径写回表单。 */
  handleValueChange = (newJsonData: any) => {
    const { keyRoute, jsonStore } = this.props;
    const { updateFormValueData } = jsonStore || {};
    if (keyRoute != null) updateFormValueData?.(keyRoute, newJsonData);
  };

  /** 首次渲染前按编辑器标识、路径和类型尝试恢复JSON 内容字段的缓存值。 */
  componentWillMount() {
    catchJsonDataByWebCache.call(this);
  }

  /** 仅在字段路径改变时查询新位置的缓存，避免普通属性更新触发重复恢复。 */
  componentWillReceiveProps(nextProps: BaseRendererProps) {
    if (nextProps.keyRoute !== this.props.keyRoute) {
      catchJsonDataByWebCache.call(this, nextProps.keyRoute);
    }
  }

  /** 已有值为 undefined 时才回退到默认数据，再将内容和只读配置传给源码视图。 */
  render() {
    const { schemaStore, jsonStore } = this.props;
    const { pageScreen } = schemaStore || {};
    const { getJSONDataByKeyRoute } = jsonStore || {};
    const { nodeKey, jsonKey, keyRoute, targetJsonSchema } = this.props;

    const readOnly = targetJsonSchema.readOnly || false; // 是否只读（默认可编辑）
    // const isRequired = targetJsonSchema.isRequired || false; // 是否必填（默认非必填）
    // 从jsonData中获取对应的数值
    let curJsonData = getJSONDataByKeyRoute(keyRoute);

    if (curJsonData === undefined) curJsonData = targetJsonSchema.default ?? {};
    const style = targetJsonSchema.style
      ? buildStyle(toJS(targetJsonSchema.style))
      : {};
    const titleStyle = targetJsonSchema.titleStyle
      ? buildStyle(toJS(targetJsonSchema.titleStyle))
      : {};
    const contentStyle = targetJsonSchema.contentStyle
      ? buildStyle(toJS(targetJsonSchema.contentStyle))
      : {};

    // 与常规字段共用宽屏标题列和窄屏换行规则，操作区只占用源码编辑器内部的空间。
    const layout =
      pageScreen === 'wideScreen'
        ? 'wide-screen-element-warp'
        : 'mobile-screen-element-warp';
    return (
      <div
        className={`${layout} je-json-field je-fluid-field`}
        id={nodeKey}
        style={style}
      >
        <div className="element-title" style={titleStyle}>
          {/* 只读标记位于标题前，保留宽屏标题的右对齐边界，也不遮挡编辑区内的源码。 */}
          {readOnly && <span className="je-json-readonly">只读</span>}
          <Tooltip
            title={
              pageScreen === 'wideScreen' ? targetJsonSchema.description : ''
            }
            placement="top"
          >
            <span className="title-text" title={targetJsonSchema.title}>
              {targetJsonSchema.title}
              {targetJsonSchema.showKey && (
                <span>（{truncate(jsonKey || '', { length: 15 })}）</span>
              )}
            </span>
          </Tooltip>
          {pageScreen === 'mobileScreen' && targetJsonSchema.description && (
            <Tooltip title={targetJsonSchema.description} placement="top">
              <InfoCircleOutlined className="info-icon" />
            </Tooltip>
          )}
        </div>
        <div className="content-item" style={contentStyle}>
          {/* 按字段声明复用源码编辑器的根类型校验。未指定时仍允许任意 JSON 值。 */}
          <JsonView
            tools
            jsonData={curJsonData}
            kind={targetJsonSchema.jsonKind}
            readOnly={readOnly}
            onChange={this.handleValueChange}
            maxLines={30}
          />
        </div>
      </div>
    );
  }
}

export default JsonFormSchema;
