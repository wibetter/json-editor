/*
 * 处理数字字段的键盘输入、清空和步进按钮操作。
 * 加减时根据配置或当前值和步长确定小数精度，再将结果限制在允许的数值区间内。
 */

import * as React from 'react';
// import { inject, observer } from 'mobx-react';
import { registerRenderer } from '$core/factory';
import { toJS } from 'mobx';
import round from 'lodash/round';
import { BaseRendererProps } from '$types/index';
import { InputNumber, message, Tooltip } from 'antd';
import { InfoCircleOutlined } from '@ant-design/icons';
import { truncate } from '@wibetter/json-utils';
import { catchJsonDataByWebCache } from '$mixins/index';
import { isNeedTwoColWarpStyle, buildStyle } from '$utils/index';
import './index.scss';

class NumberFormSchema extends React.PureComponent<BaseRendererProps> {
  /** 首次渲染前按编辑器标识、路径和类型尝试恢复数字字段的缓存值。 */
  componentWillMount() {
    catchJsonDataByWebCache.call(this);
  }

  /** 仅在字段路径改变时查询新位置的缓存，避免普通属性更新触发重复恢复。 */
  componentWillReceiveProps(nextProps: BaseRendererProps) {
    if (nextProps.keyRoute !== this.props.keyRoute) {
      catchJsonDataByWebCache.call(this, nextProps.keyRoute);
    }
  }

  /** 统一处理键盘输入和按钮提交。清空产生的 null 允许写回，显式设置的上下限也适用于数值 0。 */
  handleValueChange = (newVal: number | null) => {
    const { keyRoute, jsonStore, targetJsonSchema } = this.props;
    const { updateFormValueData } = jsonStore || {};
    if (targetJsonSchema.readOnly) return;
    if (newVal != null && newVal < targetJsonSchema.minimum) {
      message.warning(
        `小于设定的最小数值${targetJsonSchema.minimum}，请重新输入。`,
      );
    } else if (newVal != null && newVal > targetJsonSchema.maximum) {
      message.warning(
        `超过设定的最大数值${targetJsonSchema.maximum}，请重新输入。`,
      );
    } else {
      updateFormValueData?.(keyRoute, newVal); // 更新数值
    }
  };

  /** 从当前值加减一个步长，按小数位数舍入后再限制到闭区间。到达端点后继续点击仍停留在端点。 */
  numberChange = (type: 'plus' | 'minus', curValue: number | undefined) => {
    const {
      step = 1,
      minimum = 0,
      maximum = 1000000,
      precision,
    } = this.props.targetJsonSchema;
    const current = curValue ?? 0;
    // 未指定 precision 时取当前值和步长所需的最大小数位数。科学计数法也要计入指数，例如 1e-3 需要三位。
    const decimals = (n: number) => {
      const [mantissa, exponent] = String(n).split('e');
      return Math.max(
        0,
        (mantissa.split('.')[1]?.length ?? 0) - Number(exponent || 0),
      );
    };
    const digits = precision ?? Math.max(decimals(current), decimals(step));
    const next = round(current + (type === 'plus' ? step : -step), digits);
    this.handleValueChange(Math.min(maximum, Math.max(minimum, next)));
  };

  /** 按范围、步长和精度配置数值输入框，提供与键盘输入共用提交逻辑的加减按钮。 */
  render() {
    const { schemaStore, jsonStore } = this.props;
    const { pageScreen } = schemaStore || {};
    const { readField = jsonStore?.getJSONDataByKeyRoute } = jsonStore || {};
    const { keyRoute, jsonKey, targetJsonSchema } = this.props;
    // 从jsonData中获取对应的数值
    const curJsonData = readField?.(keyRoute);
    const value =
      curJsonData === undefined ? targetJsonSchema.default : curJsonData;
    const readOnly = targetJsonSchema.readOnly || false; // 是否只读（默认可编辑）
    const isRequired = targetJsonSchema.isRequired || false; // 是否必填（默认非必填）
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
            ? 'wide-screen-element-warp'
            : `mobile-screen-element-warp ${
                isNeedTwoCol ? 'two-col-element-warp' : ''
              }`
        }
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
            <div className="input-number-wrap">
              <button
                type="button"
                disabled={readOnly}
                className="number-btn minus"
                title="减少一个步长"
                onClick={() => {
                  this.numberChange('minus', value);
                }}
              >
                -
              </button>
              <InputNumber
                id={`inputNumber-${keyRoute}`}
                // ref="inputNumber"
                className="number-cont"
                style={{ display: 'inline-block' }}
                disabled={readOnly}
                required={isRequired}
                placeholder={
                  targetJsonSchema.placeholder ||
                  `请输入${targetJsonSchema.title}`
                }
                min={targetJsonSchema.minimum ?? 0}
                max={targetJsonSchema.maximum ?? 1000000}
                step={targetJsonSchema.step ?? 1}
                precision={targetJsonSchema.precision}
                value={value ?? null}
                onChange={this.handleValueChange}
              />
              <button
                type="button"
                disabled={readOnly}
                className="number-btn plus"
                title="增加一个步长"
                onClick={() => {
                  this.numberChange('plus', value);
                }}
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

// 注册成一个json-editor渲染器
registerRenderer({
  type: 'number',
  component: NumberFormSchema,
});

export default NumberFormSchema;
