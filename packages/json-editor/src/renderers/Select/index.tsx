/*
 * 渲染可搜索、可清空的单选或多选下拉框，转换对象选项以便回显和选择。
 * 提交时恢复原始选项值，并根据 withLabel 决定是否一并保存显示标签。
 */

import * as React from 'react';
// import { inject, observer } from 'mobx-react';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import { toJS } from 'mobx';
import { truncate, isArray, isObject } from '@wibetter/json-utils';
import { Select, Tooltip } from 'antd';
const { Option } = Select;
import { catchJsonDataByWebCache } from '$mixins/index';
import { InfoCircleOutlined } from '@ant-design/icons';
import { isNeedTwoColWarpStyle, buildStyle, formatOptions } from '$utils/index';
import './index.scss';

/**
 * select下拉选择类型
 */
class SelectSchema extends React.PureComponent<BaseRendererProps> {
  optionValue: Record<string, any> = {}; // 记录options中对象类型的value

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

  /** 将选择器使用的字符串键还原为原始选项值，开启 withLabel 时为每个结果附上标签。 */
  handleValueChange = (value: any, option?: any) => {
    const { keyRoute, jsonStore, targetJsonSchema } = this.props;
    const { updateFormValueData } = jsonStore || {};
    let curValue = value;
    const withLabel = targetJsonSchema.withLabel;

    if (isArray(value)) {
      const valueArray: any[] = [];
      value.forEach((valItem: any, index: number) => {
        let valueStr = valItem;
        if (isObject(valueStr)) {
          valueStr = JSON.stringify(valItem);
          valueStr.replaceAll(' ', '');
        }
        let curItem = this.optionValue[valueStr] ?? valItem;

        if (withLabel && option && isArray(option)) {
          curItem = {
            value: curItem,
            label: option[index].children || option[index].label,
          };
        }

        valueArray.push(curItem);
      });
      curValue = valueArray;
    } else {
      curValue = this.optionValue[value] ?? value;

      if (withLabel && option) {
        curValue = {
          value: curValue,
          label: option.children || option.label,
        };
      }
    }

    updateFormValueData && keyRoute && updateFormValueData(keyRoute, curValue); // 更新数值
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

    const optionsFormat = formatOptions(toJS(options));
    options = optionsFormat.options;
    this.optionValue = optionsFormat.optionValue;

    if (isArray(curJsonData)) {
      const valueArray: any[] = [];
      curJsonData.forEach((valItem: any) => {
        let valueStr = valItem;
        if (isObject(valueStr)) {
          valueStr = JSON.stringify(valItem);
        }
        valueArray.push(valueStr);
      });
      curJsonData = valueArray;
    }

    let curValue = curJsonData ?? targetJsonSchema.default;
    if (isObject(curValue)) {
      curValue = JSON.stringify(curValue);
    }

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
            <Select
              showSearch={targetJsonSchema.showSearch ?? true}
              mode={targetJsonSchema.multiple ? 'multiple' : undefined}
              defaultActiveFirstOption={
                targetJsonSchema.defaultActiveFirstOption ?? false
              } // 默认不选中第一条
              style={{ display: 'inline-block', minWidth: '120px' }}
              onChange={this.handleValueChange}
              defaultValue={curValue}
              disabled={readOnly}
              allowClear={targetJsonSchema.allowClear ?? true}
            >
              {options &&
                options.length > 0 &&
                options.map((item: any, optionIndex: number) => {
                  const optionLabel = item.label || item.name;
                  const optionNodeKey = `${nodeKey}-select-${optionLabel}`;
                  return (
                    <Option value={item.value} key={optionNodeKey}>
                      {optionLabel}
                    </Option>
                  );
                })}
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
