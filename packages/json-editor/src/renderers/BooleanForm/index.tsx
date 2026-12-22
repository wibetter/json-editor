/*
 * 使用开关编辑 boolean 字段，按当前值或默认值显示 true 与 false。
 * 切换时将布尔值写回对应路径，字段只读时禁用开关。
 */

import * as React from 'react';
// import { inject, observer } from 'mobx-react';
import { registerRenderer } from '$core/factory';
import { toJS } from 'mobx';
import { Switch, Tooltip } from 'antd';
import { InfoCircleOutlined } from '@ant-design/icons';
import RcSwitch from 'rc-switch';
import { truncate } from '@wibetter/json-utils';
import { catchJsonDataByWebCache } from '$mixins/index';
import { isNeedTwoColWarpStyle, buildStyle } from '$utils/index';
import { BaseRendererProps } from '$types/index';
import 'rc-switch/assets/index.css';
import './index.scss';

class BooleanFormSchema extends React.PureComponent<BaseRendererProps> {
  /** 将开关的值变更回调绑定到当前字段实例。 */
  constructor(props: BaseRendererProps) {
    super(props);
    this.handleValueChange = this.handleValueChange.bind(this);
  }

  /** 首次渲染前按编辑器标识、路径和类型尝试恢复开关字段的缓存值。 */
  componentWillMount() {
    catchJsonDataByWebCache.call(this);
  }

  /** 仅在字段路径改变时查询新位置的缓存，避免普通属性更新触发重复恢复。 */
  componentWillReceiveProps(nextProps: BaseRendererProps) {
    if (nextProps.keyRoute !== this.props.keyRoute) {
      catchJsonDataByWebCache.call(this, nextProps.keyRoute);
    }
  }

  /** 将开关的布尔状态直接写入当前字段，保留关闭时的 false。 */
  handleValueChange = (checked: boolean) => {
    const { keyRoute, jsonStore } = this.props;
    const { updateFormValueData } = jsonStore || {};
    updateFormValueData &&
      keyRoute != null &&
      updateFormValueData(keyRoute, checked); // 更新数值
  };

  /** 根据字段值或默认值初始化开关，按只读配置控制是否允许切换。 */
  render() {
    const { schemaStore, jsonStore } = this.props;
    const { pageScreen } = schemaStore || {};
    const { readField = jsonStore?.getJSONDataByKeyRoute } = jsonStore || {};

    const { keyRoute, jsonKey, nodeKey, targetJsonSchema } = this.props;
    // 从jsonData中获取对应的数值
    const curJsonData = readField && keyRoute != null && readField(keyRoute);
    const isNeedTwoCol = isNeedTwoColWarpStyle(targetJsonSchema.type); // 是否需要设置成两栏布局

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
            ? 'boolean-form-item wide-screen-element-warp'
            : `boolean-form-item mobile-screen-element-warp ${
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
            <RcSwitch
              style={{ display: 'inline-block' }}
              checked={
                curJsonData !== undefined
                  ? curJsonData
                  : targetJsonSchema.default
              }
              checkedChildren="true"
              unCheckedChildren="false"
              onChange={this.handleValueChange}
              disabled={targetJsonSchema.readOnly}
            />
          </div>
        </div>
      </div>
    );
  }
}

// 注册成一个json-editor渲染器
registerRenderer({
  type: 'boolean',
  component: BooleanFormSchema,
});

export default BooleanFormSchema;
