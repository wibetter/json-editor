/*
 * 用层级选项配置级联选择器，支持搜索、清空、只读以及单选和多选模式。
 * 将用户选中的路径或路径集合写回当前字段。
 */

import * as React from 'react';
// import { inject, observer } from 'mobx-react';
import { registerRenderer } from '$core/factory';
import { toJS } from 'mobx';
import { BaseRendererProps } from '$types/index';
import { truncate } from '@wibetter/json-utils';
import { Cascader, Tooltip } from 'antd';
import { catchJsonDataByWebCache } from '$mixins/index';
import { InfoCircleOutlined } from '@ant-design/icons';
import { isNeedTwoColWarpStyle, buildStyle } from '$utils/index';
import './index.scss';

/**
 * Cascader 级联选择
 * 文档地址：https://ant-design.antgroup.com/components/cascader-cn
 */

class CascaderSchema extends React.PureComponent<BaseRendererProps> {
  /** 将级联选择的值变更回调绑定到当前字段实例。 */
  constructor(props: BaseRendererProps) {
    super(props);
    this.handleValueChange = this.handleValueChange.bind(this);
  }

  /** 首次渲染前按编辑器标识、路径和类型尝试恢复级联选择字段的缓存值。 */
  componentWillMount() {
    catchJsonDataByWebCache.call(this);
  }

  /** 仅在字段路径改变时查询新位置的缓存，避免普通属性更新触发重复恢复。 */
  componentWillReceiveProps(nextProps: BaseRendererProps) {
    if (nextProps.keyRoute !== this.props.keyRoute) {
      catchJsonDataByWebCache.call(this, nextProps.keyRoute);
    }
  }

  /** 将级联选择器返回的路径或多条路径原样写回字段。 */
  handleValueChange = (value: any) => {
    const { keyRoute, jsonStore } = this.props;
    const { updateFormValueData } = jsonStore || {};
    updateFormValueData &&
      keyRoute != null &&
      updateFormValueData(keyRoute, value); // 更新数值
  };

  /** 将层级选项与初始路径传给级联选择器，应用多选、清空和搜索设置。 */
  render() {
    const { schemaStore, jsonStore } = this.props;
    const { pageScreen } = schemaStore || {};
    const { getJSONDataByKeyRoute } = jsonStore || {};
    const { nodeKey, jsonKey, keyRoute, targetJsonSchema } = this.props;
    // 从jsonData中获取对应的数值
    const curJsonData =
      getJSONDataByKeyRoute &&
      keyRoute != null &&
      getJSONDataByKeyRoute(keyRoute);
    const options = targetJsonSchema.options || [];
    const isNeedTwoCol = isNeedTwoColWarpStyle(targetJsonSchema.type); // 是否需要设置成两栏布局
    const readOnly = targetJsonSchema.readOnly || false; // 是否只读（默认可编辑）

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
            ? 'wide-screen-element-warp'
            : `mobile-screen-element-warp ${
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
          <div className="form-item-box select-box">
            <Cascader
              showSearch={targetJsonSchema.showSearch ?? true}
              style={{ display: 'inline-block', minWidth: '120px' }}
              options={options}
              onChange={this.handleValueChange}
              value={curJsonData ?? targetJsonSchema.default}
              disabled={targetJsonSchema.readOnly}
              allowClear={targetJsonSchema.allowClear ?? true}
              multiple={targetJsonSchema.multiple ?? false}
            />
          </div>
        </div>
      </div>
    );
  }
}

// 注册成一个json-editor渲染器
registerRenderer({
  type: 'cascader',
  component: CascaderSchema,
});

export default CascaderSchema;
