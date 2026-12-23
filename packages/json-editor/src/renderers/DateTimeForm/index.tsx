/*
 * 为 date 和 date-time 共用日期选择器，按类型决定是否同时选择时间。
 * 按对应格式回显已有值，并将选中的日期或日期时间保存为字符串。
 */

import * as React from 'react';
// import { inject, observer } from 'mobx-react';
import { registerRenderer } from '$core/factory';
import { toJS } from 'mobx';
import { BaseRendererProps } from '$types/index';
import { dateFormats, pickerDate } from '$utils/date';
import { DatePicker, Tooltip } from 'antd';
import { InfoCircleOutlined } from '@ant-design/icons';
import { truncate } from '@wibetter/json-utils';
import { catchJsonDataByWebCache } from '$mixins/index';
import { isNeedTwoColWarpStyle, buildStyle } from '$utils/index';

class DateTimeFormSchema extends React.PureComponent<BaseRendererProps> {
  /** 将日期选择的值变更回调绑定到当前字段实例。 */
  constructor(props: BaseRendererProps) {
    super(props);
    this.handleValueChange = this.handleValueChange.bind(this);
  }

  /** 首次渲染前按编辑器标识、路径和类型尝试恢复日期选择字段的缓存值。 */
  componentWillMount() {
    catchJsonDataByWebCache.call(this);
  }

  /** 仅在字段路径改变时查询新位置的缓存，避免普通属性更新触发重复恢复。 */
  componentWillReceiveProps(nextProps: BaseRendererProps) {
    if (nextProps.keyRoute !== this.props.keyRoute) {
      catchJsonDataByWebCache.call(this, nextProps.keyRoute);
    }
  }

  /** 保存选择器返回的日期文本，避免将日期对象写入 JSON。 */
  handleValueChange = (event: any, dateString: string) => {
    const { keyRoute, jsonStore } = this.props;
    const { updateFormValueData } = jsonStore || {};
    updateFormValueData?.(keyRoute, dateString);
  };

  /** 按字段类型决定是否展示时间选择，日期时间按分钟显示。 */
  render() {
    const { schemaStore, jsonStore } = this.props;
    const { pageScreen } = schemaStore || {};
    const { readField = jsonStore?.getJSONDataByKeyRoute } = jsonStore || {};
    const { keyRoute, jsonKey, nodeKey, targetJsonSchema } = this.props;
    const curType = targetJsonSchema.type;
    const readOnly = targetJsonSchema.readOnly || false; // 是否只读（默认可编辑）
    const isRequired = targetJsonSchema.isRequired || false; // 是否必填（默认非必填）
    const timeFormat =
      curType === 'date-time' ? dateFormats['date-time'] : dateFormats.date;
    // 从jsonData中获取对应的数值
    const curJsonData = readField?.(keyRoute);
    const currentValue = curJsonData ?? targetJsonSchema.default;
    const isNeedTwoCol = isNeedTwoColWarpStyle(curType); // 是否需要设置成两栏布局

    const style = targetJsonSchema.style
      ? buildStyle(toJS(targetJsonSchema.style))
      : {};
    const titleStyle = targetJsonSchema.titleStyle
      ? buildStyle(toJS(targetJsonSchema.titleStyle))
      : {};
    const contentStyle = targetJsonSchema.contentStyle
      ? buildStyle(toJS(targetJsonSchema.contentStyle))
      : {};

    return (
      <div
        className={
          pageScreen === 'wideScreen'
            ? 'wide-screen-element-warp je-fluid-field'
            : `mobile-screen-element-warp je-fluid-field ${
                isNeedTwoCol ? 'two-col-element-warp' : ''
              }`
        }
        // key={nodeKey}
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
          <div className="form-item-box">
            <DatePicker
              disabled={readOnly}
              required={isRequired}
              showTime={curType === 'date-time' && { format: dateFormats.time }}
              format={timeFormat}
              placeholder={
                targetJsonSchema.placeholder ||
                `请输入${targetJsonSchema.title}`
              }
              value={pickerDate(
                currentValue,
                curType === 'date-time'
                  ? [timeFormat, timeFormat + ':ss']
                  : timeFormat,
              )}
              onChange={this.handleValueChange}
            />
          </div>
        </div>
      </div>
    );
  }
}

// 注册成一个json-editor渲染器
registerRenderer({
  type: 'date',
  component: DateTimeFormSchema,
});

registerRenderer({
  type: 'date-time',
  component: DateTimeFormSchema,
});

export default DateTimeFormSchema;
