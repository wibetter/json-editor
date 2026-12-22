/*
 * 渲染 input-rate 评分字段，支持星标数量、半星、清空及各分值的提示文字。
 * 读取当前分值控制星标显示，将用户选定的数值写回字段。
 */

import * as React from 'react';
import { registerRenderer } from '$core/factory';
import { toJS } from 'mobx';
import { BaseRendererProps } from '$types/index';
import { Rate, Tooltip } from 'antd';
import { InfoCircleOutlined } from '@ant-design/icons';
import { truncate } from '@wibetter/json-utils';
import { catchJsonDataByWebCache } from '$mixins/index';
import { isNeedTwoColWarpStyle, buildStyle } from '$utils/index';
import './index.scss';

class RateFormSchema extends React.PureComponent<BaseRendererProps> {
  /** 将评分的值变更回调绑定到当前字段实例。 */
  constructor(props: BaseRendererProps) {
    super(props);
    this.handleValueChange = this.handleValueChange.bind(this);
  }

  /** 首次渲染前按编辑器标识、路径和类型尝试恢复评分字段的缓存值。 */
  componentWillMount() {
    catchJsonDataByWebCache.call(this);
  }

  /** 仅在字段路径改变时查询新位置的缓存，避免普通属性更新触发重复恢复。 */
  componentWillReceiveProps(nextProps: BaseRendererProps) {
    if (nextProps.keyRoute !== this.props.keyRoute) {
      catchJsonDataByWebCache.call(this, nextProps.keyRoute);
    }
  }

  /** 将评分控件返回的数值写回当前字段，支持半星对应的小数分值。 */
  handleValueChange = (value: number) => {
    const { keyRoute, jsonStore } = this.props;
    const { updateFormValueData } = jsonStore || {};
    updateFormValueData &&
      keyRoute != null &&
      updateFormValueData(keyRoute, value);
  };

  /** 用表单中的分值控制星标显示，按配置设置数量、尺寸和提示文字。 */
  render() {
    const { schemaStore, jsonStore } = this.props;
    const { pageScreen } = schemaStore || {};
    const { readField = jsonStore?.getJSONDataByKeyRoute } = jsonStore || {};
    const { keyRoute, jsonKey, nodeKey, targetJsonSchema } = this.props;

    const curJsonData = readField && keyRoute != null && readField(keyRoute);
    const isNeedTwoCol = isNeedTwoColWarpStyle(targetJsonSchema.type);

    const style = targetJsonSchema.style
      ? buildStyle(toJS(targetJsonSchema.style))
      : {};
    const titleStyle = targetJsonSchema.titleStyle
      ? buildStyle(toJS(targetJsonSchema.titleStyle))
      : {};
    const contentStyle = targetJsonSchema.contentStyle
      ? buildStyle(toJS(targetJsonSchema.contentStyle))
      : {};

    const readOnly = targetJsonSchema.readOnly || false;
    const isRequired = targetJsonSchema.isRequired || false;
    const count = targetJsonSchema.count || 5;
    const allowHalf = targetJsonSchema.allowHalf || false;
    const allowClear =
      targetJsonSchema.allowClear !== undefined
        ? targetJsonSchema.allowClear
        : true;
    const size = targetJsonSchema.size || 'default';

    // 将逗号分隔的字符串转为 tooltips 数组
    const rawTooltips = targetJsonSchema.tooltips;
    const tooltips =
      rawTooltips && typeof rawTooltips === 'string'
        ? rawTooltips.split(',').map((s: string) => s.trim())
        : undefined;

    const currentValue =
      curJsonData !== undefined && curJsonData !== null
        ? curJsonData
        : targetJsonSchema.default;

    return (
      <div
        className={
          pageScreen === 'wideScreen'
            ? 'rate-form-item wide-screen-element-warp'
            : `rate-form-item mobile-screen-element-warp ${
                isNeedTwoCol ? 'two-col-element-warp' : ''
              }`
        }
        id={nodeKey}
        style={style}
      >
        <div className="element-title" style={titleStyle}>
          <Tooltip
            title={
              pageScreen === 'wideScreen' ? targetJsonSchema.description : ''
            }
            placement="top"
          >
            <span className="title-text" title={targetJsonSchema.title}>
              {targetJsonSchema.title}
              {isRequired && <span className="required-mark">*</span>}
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
          <div className="form-item-box rate-form-box">
            <Rate
              count={count}
              allowHalf={allowHalf}
              allowClear={allowClear}
              disabled={readOnly}
              value={currentValue}
              tooltips={tooltips}
              className={`rate-input rate-size-${size}`}
              onChange={this.handleValueChange}
            />
            {currentValue !== undefined && currentValue !== null && (
              <span className="rate-value-text">{currentValue} 分</span>
            )}
          </div>
        </div>
      </div>
    );
  }
}

registerRenderer({
  type: 'input-rate',
  component: RateFormSchema,
});

export default RateFormSchema;
