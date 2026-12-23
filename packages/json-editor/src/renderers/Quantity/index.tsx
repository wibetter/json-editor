/*
 * 将带单位的字符串拆分为数值和单位，分别提供编辑控件。
 * 修改数值或切换单位时保留另一部分，合并为带单位的字符串提交。
 */

import * as React from 'react';
import { registerRenderer } from '$core/factory';
import { toJS } from 'mobx';
import { BaseRendererProps } from '$types/index';
import { InputNumber, Tooltip, AutoComplete, Select } from 'antd';
import type { InputNumberProps } from 'antd';
import { CheckOutlined, InfoCircleOutlined } from '@ant-design/icons';
import { truncate, isArray } from '@wibetter/json-utils';
import { catchJsonDataByWebCache } from '$mixins/index';
import { isNeedTwoColWarpStyle, buildStyle } from '$utils/index';
import './index.scss';

/** 拆分 1.5rem、100% 等计量值。未指定单位时沿用字段的默认单位。 */
const parseQuantityString = (
  str: unknown,
  defaultUnit: string = 'px',
): { num: string; unit: string } => {
  if (typeof str !== 'string' || !str || str === defaultUnit) {
    return { num: '', unit: defaultUnit };
  }
  // 自动补全在输入过程中同步值。保留尚未输入小数部分的 "1." 和单独的负号，避免把单位带回输入框。
  const match = str.match(/^(-?\d*\.?\d*)([a-zA-Z%]*)$/);
  if (match?.[1]) {
    return { num: match[1], unit: match[2] || defaultUnit };
  }
  return { num: str, unit: defaultUnit };
};

/**
 * 数字框在输入时维护本地草稿，让方向键按当前输入的数值步进。
 * 只在回车、失焦或步进时通知宿主，切换外部数据时则以新数值为准。
 * 读取 InputNumber 解析后的十进制字符串，避免直接从键盘事件的容器上读取 value。
 */
function QuantityNumber({
  value,
  onCommit,
  ...props
}: InputNumberProps<string> & {
  value: string;
  onCommit: (next: string) => void;
}) {
  const [draft, setDraft] = React.useState(value);
  React.useLayoutEffect(() => setDraft(value), [value]);
  const commit = () => {
    if (draft !== value) onCommit(draft);
  };
  return (
    <InputNumber<string>
      {...props}
      stringMode
      controls={false}
      value={draft || null}
      onChange={(next) => setDraft(next ?? '')}
      onStep={onCommit}
      onPressEnter={commit}
      onBlur={commit}
    />
  );
}

class QuantitySchema extends React.PureComponent<BaseRendererProps> {
  // 空输入也允许先选择单位。只在当前字段内记住选择，等数值补齐后再提交完整字符串。
  state = { emptyUnit: '' };

  /** 首次渲染前按编辑器标识、路径和类型尝试恢复计量字段的缓存值。 */
  componentWillMount() {
    catchJsonDataByWebCache.call(this);
  }

  /** 仅在字段路径改变时查询新位置的缓存，避免普通属性更新触发重复恢复。 */
  componentWillReceiveProps(nextProps: BaseRendererProps) {
    if (nextProps.keyRoute !== this.props.keyRoute) {
      this.setState({ emptyUnit: '' });
      catchJsonDataByWebCache.call(this, nextProps.keyRoute);
    }
  }

  /** 在提交前读取最新字段，保证从数值框直接点开单位菜单时使用刚刚失焦保存的数值。 */
  getCurrent = () => {
    const { keyRoute, jsonStore, targetJsonSchema } = this.props;
    const read = jsonStore.readField || jsonStore.getJSONDataByKeyRoute;
    const value = read(keyRoute) ?? '';
    const defaultUnit = targetJsonSchema.properties?.quantity?.default || 'px';
    const { num, unit } = parseQuantityString(value, defaultUnit);
    return { value, num, unit: num ? unit : this.state.emptyUnit || unit };
  };

  /** 统一处理两种输入模式和单位切换。清空只写入空串，回车后的失焦也不会重复提交。 */
  save = (num: string, unit: string) => {
    const { keyRoute, jsonStore, targetJsonSchema, onChange } = this.props;
    if (targetJsonSchema.readOnly) return;
    const next = num === '' ? '' : num + unit;
    const pending = num === '' ? unit : '';
    if (this.state.emptyUnit !== pending) this.setState({ emptyUnit: pending });
    if (next === this.getCurrent().value) return;
    if (onChange) onChange(next);
    else jsonStore.updateFormValueData(keyRoute, next);
  };

  /** 自动补全清空时可能传入 undefined，数字 0 则是一个有效选项。 */
  handleValueChange = (value?: string | number | null) => {
    this.save(String(value ?? ''), this.getCurrent().unit);
  };

  /** 更换单位只更新后缀，保留小数和负号，不隐式换算数值。 */
  handleUnitChange = (unit: string) => {
    this.save(this.getCurrent().num, unit);
  };

  /** 数值和单位左右排列，数值区可按配置切换为自动补全，右侧的单位选择器保持一致。 */
  render() {
    const { schemaStore, jsonStore, jsonKey, nodeKey, targetJsonSchema } =
      this.props;
    const { pageScreen } = schemaStore || {};
    const { options: _editorOptions } = jsonStore || {};
    const readOnly = !!targetJsonSchema.readOnly;
    const unitJsonSchema = targetJsonSchema.properties?.unit || {};
    const quantitySchema = targetJsonSchema.properties?.quantity;
    const { num: curNum, unit: curUnit } = this.getCurrent();
    const units = Array.isArray(quantitySchema?.options)
      ? quantitySchema.options
      : [{ label: curUnit, value: curUnit }];
    // 两种输入方式使用相同的名称、占位和禁用状态，屏幕阅读器能区分同一面板里的宽度和高度。
    const title = targetJsonSchema.title || jsonKey || '计量';
    const valueProps = {
      className: 'je-quantity-value',
      'aria-label': title + '数值',
      variant: 'borderless' as const,
      disabled: readOnly,
      placeholder:
        unitJsonSchema.placeholder ||
        targetJsonSchema.placeholder ||
        `请输入${unitJsonSchema.title || title}`,
    };

    const isNeedTwoCol = isNeedTwoColWarpStyle(targetJsonSchema.type);
    const autoComplete = targetJsonSchema.autoComplete || false;

    const editorOptions = _editorOptions || {};
    let defaultOptions: any[] = [];
    if (editorOptions.GlobalOptions && isArray(editorOptions.GlobalOptions)) {
      defaultOptions = editorOptions.GlobalOptions;
    }
    const options = targetJsonSchema.options || defaultOptions;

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
            ? 'wide-screen-element-warp je-fluid-field je-quantity-field'
            : `mobile-screen-element-warp je-fluid-field je-quantity-field ${isNeedTwoCol ? 'two-col-element-warp' : ''}`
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
            <div
              className="je-quantity"
              role="group"
              aria-label={title}
              aria-disabled={readOnly}
            >
              {autoComplete ? (
                <AutoComplete
                  {...valueProps}
                  options={options}
                  allowClear
                  value={curNum}
                  onChange={this.handleValueChange}
                />
              ) : (
                <QuantityNumber
                  {...valueProps}
                  key={this.props.keyRoute}
                  step={unitJsonSchema.step ?? 1}
                  value={curNum}
                  onCommit={this.handleValueChange}
                />
              )}
              {/* 单位菜单按内容展开，避免窄按钮截断自定义单位名称。 */}
              <Select
                className="je-quantity-unit"
                aria-label={title + '单位'}
                variant="borderless"
                size="small"
                disabled={readOnly}
                popupMatchSelectWidth={false}
                menuItemSelectedIcon={<CheckOutlined />}
                placement="bottomRight"
                value={curUnit}
                options={units}
                onChange={this.handleUnitChange}
              />
            </div>
          </div>
        </div>
      </div>
    );
  }
}

// 注册成一个json-editor渲染器
registerRenderer({
  type: 'quantity',
  component: QuantitySchema,
});

export default QuantitySchema;
