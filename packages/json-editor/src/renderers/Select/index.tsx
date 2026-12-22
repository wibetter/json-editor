/*
 * 渲染可搜索、可清空的单选或多选下拉框，转换对象选项以便回显和选择。
 * 提交时恢复原始选项值，并根据 withLabel 决定是否一并保存显示标签。
 */

import * as React from 'react';
// import { inject, observer } from 'mobx-react';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import isEqual from 'lodash/isEqual';
import { toJS } from 'mobx';
import { truncate, isArray, isObject } from '@wibetter/json-utils';
import { Select, Tooltip } from 'antd';
const { Option } = Select;
import { catchJsonDataByWebCache } from '$mixins/index';
import { InfoCircleOutlined } from '@ant-design/icons';
import { isNeedTwoColWarpStyle, buildStyle } from '$utils/index';
import './index.scss';

/**
 * select下拉选择类型
 */
class SelectSchema extends React.PureComponent<BaseRendererProps> {
  private choices: { label: string; value: unknown }[] = [];

  /** 将下拉选择的值变更回调绑定到当前字段实例。 */
  constructor(props: BaseRendererProps) {
    super(props);
    this.handleValueChange = this.handleValueChange.bind(this);
  }

  /** 首次渲染前按编辑器标识、路径和类型尝试恢复下拉选择字段的缓存值。 */
  componentWillMount() {
    catchJsonDataByWebCache.call(this);
  }

  /** 仅在字段路径改变时查询新位置的缓存，避免普通属性更新触发重复恢复。 */
  componentWillReceiveProps(nextProps: BaseRendererProps) {
    if (nextProps.keyRoute !== this.props.keyRoute) {
      catchJsonDataByWebCache.call(this, nextProps.keyRoute);
    }
  }

  /** AntD 只接收唯一的字符串键，保存时恢复原始值和当前标签。 */
  handleValueChange = (value: any) => {
    const { jsonStore, keyRoute, targetJsonSchema } = this.props;
    const decode = (id: string) => {
      const item = this.choices[Number(id)];
      return targetJsonSchema.withLabel ? item : item?.value;
    };
    jsonStore.updateFormValueData(
      keyRoute,
      Array.isArray(value) ? value.map(decode) : decode(value),
    );
  };

  /** 将对象选项和已选值转换为可匹配的格式，保留反向索引以便提交时还原。 */
  render() {
    const { schemaStore, jsonStore } = this.props;
    const { pageScreen } = schemaStore || {};
    const { getJSONDataByKeyRoute } = jsonStore || {};
    const { nodeKey, jsonKey, keyRoute, targetJsonSchema } = this.props;
    const readOnly = targetJsonSchema.readOnly || false; // 是否只读（默认可编辑）
    // 从jsonData中获取对应的数值
    let curJsonData = getJSONDataByKeyRoute(keyRoute);
    let options = targetJsonSchema.options;
    const isNeedTwoCol = isNeedTwoColWarpStyle(targetJsonSchema.type); // 是否需要设置成两栏布局

    if (typeof options === 'string') {
      try {
        options = JSON.parse(options);
      } catch {
        options = [];
      }
    }
    this.choices = (Array.isArray(options) ? toJS(options) : []).map(
      (item: any) => ({ label: item.label ?? item.name, value: item.value }),
    );
    const encode = (saved: any) => {
      const labeled =
        targetJsonSchema.withLabel && isObject(saved) && 'value' in saved;
      const value = labeled ? saved.value : saved;
      let index = this.choices.findIndex((item) => isEqual(item.value, value));
      if (index < 0) {
        // 保留失效选项的标签与值，直至用户清除它。
        index =
          this.choices.push({
            value,
            label: labeled ? saved.label : String(value),
          }) - 1;
      }
      return String(index);
    };
    const saved = curJsonData ?? targetJsonSchema.default;
    const curValue =
      saved == null
        ? undefined
        : targetJsonSchema.multiple && Array.isArray(saved)
          ? saved.map(encode)
          : encode(saved);
    const count = Array.isArray(options) ? options.length : 0;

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
          <div className="form-item-box select-box">
            <Select
              optionFilterProp="children"
              showSearch={targetJsonSchema.showSearch ?? true}
              mode={targetJsonSchema.multiple ? 'multiple' : undefined}
              defaultActiveFirstOption={
                targetJsonSchema.defaultActiveFirstOption ?? false
              } // 默认不选中第一条
              onChange={this.handleValueChange}
              value={curValue}
              disabled={readOnly}
              allowClear={targetJsonSchema.allowClear ?? true}
            >
              {this.choices.map((item, index) => (
                <Option
                  key={index}
                  value={String(index)}
                  disabled={index >= count}
                >
                  {item.label}
                </Option>
              ))}
            </Select>
          </div>
        </div>
      </div>
    );
  }
}

// 注册成一个json-editor渲染器
registerRenderer({
  type: 'select',
  component: SelectSchema,
});

export default SelectSchema;
