/*
 * 提供内外边距的统一编辑与分方向编辑，支持候选值补全和单位显示。
 * 按上、右、下、左的顺序组合 margin 和 padding 字符串，连同 quantity 写回字段。
 */

import * as React from 'react';
// import { inject, observer } from 'mobx-react';
import { registerRenderer } from '$core/factory';
import { toJS } from 'mobx';
import { BaseRendererProps } from '$types/index';
import { InfoCircleOutlined } from '@ant-design/icons';
import { Input, Tooltip, Popover, Select, AutoComplete } from 'antd';
const { Option } = Select;
import { truncate, isNumber, isArray } from '@wibetter/json-utils';
import { buildStyle } from '$utils/index';
// @ts-ignore SVG 由 SVGR 转为内联组件，以继承当前编辑器的主题色。
import SpacingDiagram from '$assets/img/paddingMargin.svg';
import './index.scss';

interface PaddingAndMarginSchemaState {
  type: string;
  renderAction: boolean;
}

class PaddingAndMarginSchema extends React.PureComponent<
  BaseRendererProps,
  PaddingAndMarginSchemaState
> {
  /** 默认启用统一设值模式，初始化用于刷新间距预览的状态。 */
  constructor(props: BaseRendererProps) {
    super(props);
    this.state = {
      type: 'all', // 设置类型，支持 自定义设值（custom）、统一设值（all）
      renderAction: false, // 用于主动触发render的临时变量
    };
  }

  /** 首次展示前从表单读取间距与单位，填充四个方向的编辑值。 */
  componentWillMount() {
    this.initSpacing();
  }

  /** 接收属性更新时重新读取当前字段，刷新盒模型的各边数值。 */
  componentWillReceiveProps(nextProps: BaseRendererProps) {
    this.initSpacing();
  }

  // 记录内外边距和单位（无需实时响应）
  private spacing = {
    margin: {
      top: '',
      right: '',
      bottom: '',
      left: '',
    },
    padding: {
      top: '',
      right: '',
      bottom: '',
      left: '',
    },
    quantity: 'px',
  };

  /** 读取内外边距和单位，按简写中的各段填充上、右、下、左四个方向。 */
  initSpacing = () => {
    const { jsonStore } = this.props;
    const { getJSONDataByKeyRoute } = jsonStore || {};
    const { keyRoute, targetJsonSchema } = this.props;
    // 从jsonData中获取对应的数值
    const curJsonData =
      getJSONDataByKeyRoute &&
      keyRoute != null &&
      getJSONDataByKeyRoute(keyRoute);
    const marginSchema = targetJsonSchema.properties['margin'];
    const paddingSchema = targetJsonSchema.properties['padding'];
    const quantitySchema = targetJsonSchema.properties['quantity'];
    const quantity = curJsonData.quantity || quantitySchema.default; // 获取数值单位
    let marginValue = curJsonData.margin || marginSchema.default;
    let paddingValue = curJsonData.padding || paddingSchema.default;
    marginValue = isNumber(marginValue)
      ? marginValue.toString()
      : marginValue || 'auto';
    paddingValue = isNumber(paddingValue)
      ? paddingValue.toString()
      : paddingValue || 'auto';

    // 重置数值
    this.spacing.quantity = quantity;

    const marginValueArr = marginValue.split(' ');
    this.spacing.margin.top = this.getStyleValText(marginValueArr[0]);
    this.spacing.margin.right = this.getStyleValText(
      marginValueArr[1],
      paddingValue,
    );
    this.spacing.margin.bottom = this.getStyleValText(
      marginValueArr[2] || marginValueArr[0],
    );
    this.spacing.margin.left = this.getStyleValText(
      marginValueArr[3] || marginValueArr[1],
      paddingValue,
    );

    const paddingValueArr = paddingValue.split(' ');
    this.spacing.padding.top = this.getStyleValText(paddingValueArr[0]);
    this.spacing.padding.right = this.getStyleValText(
      paddingValueArr[1],
      paddingValue,
    );
    this.spacing.padding.bottom = this.getStyleValText(
      paddingValueArr[2] || paddingValueArr[0],
    );
    this.spacing.padding.left = this.getStyleValText(
      paddingValueArr[3] || paddingValueArr[1],
      paddingValue,
    );
  };

  /** 将间距文本转换为可编辑的整数，保留 auto、零、空串和以 $ 开头的变量引用。 */
  getStyleValText = (valStr: any, defaultValue?: any) => {
    let curValue: any = 'auto';
    if (valStr === 'auto' || valStr === 0 || valStr === '' || valStr === '0') {
      curValue = valStr;
    } else if (/^\$/.test(valStr)) {
      // 识别特殊字符串数值: 保留以 $ 开头的数值
      curValue = valStr;
    } else if (valStr) {
      curValue = parseInt(valStr);
      curValue = isNumber(curValue) ? curValue : 'auto';
    } else if (defaultValue !== undefined) {
      curValue = defaultValue;
    }
    return curValue;
  };

  /** 将输入值转为样式值，空串按 auto 处理，非零数值附加当前单位。 */
  getStyleVal = (valStr: any) => {
    let curValue: any = '';
    if (valStr === 'auto' || valStr === 0) {
      curValue = valStr;
    } else if (/^\$/.test(valStr)) {
      // 识别特殊字符串数值: 保留以 $ 开头的数值
      return valStr;
    } else if (valStr === '') {
      curValue = 'auto';
    } else if (valStr) {
      curValue = parseInt(valStr);
      curValue = isNumber(curValue) ? curValue : 'auto';
    }
    if (curValue === 'auto' || curValue === 0) {
      return curValue;
    }
    return `${curValue}${this.spacing.quantity}`;
  };

  /** 统一模式写入四边，分边模式只修改指定方向。 */
  setSpacing = (
    group: 'margin' | 'padding',
    value: string,
    side?: 'top' | 'right' | 'bottom' | 'left',
  ) => {
    const next = this.getStyleValText(value);
    if (side) {
      this.spacing[group][side] = next;
    } else {
      this.spacing[group] = {
        top: next,
        right: next,
        bottom: next,
        left: next,
      };
    }

    const { keyRoute, jsonStore } = this.props;
    const { updateFormValueData } = jsonStore || {};
    const { renderAction } = this.state;

    if (keyRoute != null) {
      updateFormValueData?.(keyRoute, {
        margin: this.getMarginValue(),
        padding: this.getPaddingValue(),
        quantity: this.spacing.quantity,
      });
    }

    this.setState({
      renderAction: !renderAction,
    });
  };

  /** 优先使用数据中保存的间距单位，缺失时取 Schema 中的默认单位。 */
  getQuantity = (curJsonData: any) => {
    const { targetJsonSchema } = this.props;
    const quantitySchema = targetJsonSchema.properties['quantity'];
    return curJsonData.quantity || quantitySchema.default;
  };

  /** 在输入框末尾显示当前间距单位。 */
  getSelectAfter = (curJsonData: any) => {
    return <span>{this.getQuantity(curJsonData)}</span>;
  };

  /** 在统一编辑和分边编辑间切换，保留已录入的各边数值。 */
  setType = (newVal: string) => {
    this.setState({
      type: newVal,
    });
  };

  /** 按上、右、下、左顺序拼接四个外边距值，生成 margin 简写。 */
  getMarginValue = () => {
    return `${this.getStyleVal(this.spacing.margin.top)} ${this.getStyleVal(this.spacing.margin.right)} ${this.getStyleVal(this.spacing.margin.bottom)} ${this.getStyleVal(this.spacing.margin.left)}`;
  };

  /** 按上、右、下、左顺序拼接四个内边距值，生成 padding 简写。 */
  getPaddingValue = () => {
    return `${this.getStyleVal(this.spacing.padding.top)} ${this.getStyleVal(this.spacing.padding.right)} ${this.getStyleVal(this.spacing.padding.bottom)} ${this.getStyleVal(this.spacing.padding.left)}`;
  };

  /** 根据编辑模式显示统一输入框或盒模型分区控件，按配置提供候选值补全。 */
  render() {
    const { nodeKey, jsonKey, targetJsonSchema, keyRoute } = this.props;
    const { schemaStore, jsonStore } = this.props;
    const { pageScreen } = schemaStore || {};
    const { options: _editorOptions, getJSONDataByKeyRoute } = jsonStore || {};
    const { renderAction, type } = this.state;
    // const readOnly = targetJsonSchema.readOnly || false; // 是否只读（默认可编辑）

    // 从jsonData中获取对应的数值
    const curJsonData = getJSONDataByKeyRoute(keyRoute) || {};

    const autoComplete = targetJsonSchema.autoComplete || false; // 是否支持可选项
    const curQuantity = this.getQuantity(curJsonData);

    const editorOptions = _editorOptions || {};
    let defaultOptions = [];
    if (editorOptions.GlobalOptions && isArray(editorOptions.GlobalOptions)) {
      defaultOptions = editorOptions.GlobalOptions;
    }
    const options = targetJsonSchema.options || defaultOptions; // 是否支持可选项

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
        className={`${
          pageScreen === 'wideScreen'
            ? 'wide-screen-element-warp'
            : `mobile-screen-element-warp`
        } ${renderAction ? 'render-mark' : ''}`}
        id={nodeKey}
        // key={nodeKey}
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
        <div
          className={`content-item Style-PaddingAndMargin`}
          style={contentStyle}
        >
          <div className="Style-PaddingAndMargin-inner">
            <div className="Style-PaddingAndMargin-label Style-PaddingAndMargin-label--custom">
              <div
                className={`
                  Style-PaddingAndMargin-label-all
                  ${type === 'all' ? 'Style-PaddingAndMargin-label-all--active' : ''}`}
                onClick={(event: React.MouseEvent<HTMLDivElement>) =>
                  this.setType('all')
                }
              ></div>
              <div
                className={`
                Style-PaddingAndMargin-label-custom
                ${type === 'custom' ? 'Style-PaddingAndMargin-label-custom--active' : ''}`}
                onClick={(event: React.MouseEvent<HTMLDivElement>) =>
                  this.setType('custom')
                }
              >
                <div></div>
                <div></div>
              </div>
            </div>
            {type === 'all' && (
              <div style={{ display: 'flex', marginTop: '5px' }}>
                <div className="Style-PaddingAndMargin-input">
                  {autoComplete && (
                    <div style={{ display: 'flex' }}>
                      <AutoComplete
                        className="ant-input layout-item-margin autoComplete-unit"
                        style={{ display: 'inline-block' }}
                        options={options}
                        allowClear={true}
                        defaultValue={this.spacing.margin.top}
                        onChange={(value: any) => {
                          this.setSpacing('margin', value);
                        }}
                      />
                      <Select
                        className="autoComplete-unit-suffix"
                        style={{ display: 'inline-block' }}
                        defaultValue={curQuantity || 'px'}
                      >
                        <Option value={curQuantity}>{curQuantity}</Option>
                      </Select>
                    </div>
                  )}
                  {!autoComplete && (
                    <Input
                      name="layoutMargin"
                      addonAfter={this.getSelectAfter(curJsonData)}
                      className="layout-item-margin"
                      size="small"
                      defaultValue={this.spacing.margin.top}
                      onChange={(
                        event: React.ChangeEvent<HTMLInputElement>,
                      ) => {
                        const newVal = event.target.value;
                        this.setSpacing('margin', newVal);
                      }}
                    />
                  )}
                  <div className="Style-PaddingAndMargin-input-label">
                    外边距
                  </div>
                </div>
                <div className="Style-PaddingAndMargin-input">
                  {autoComplete && (
                    <div style={{ display: 'flex' }}>
                      <AutoComplete
                        className="ant-input layout-item-padding autoComplete-unit"
                        style={{ display: 'inline-block' }}
                        options={options}
                        allowClear={true}
                        defaultValue={this.spacing.padding.top}
                        onChange={(value: any) => {
                          this.setSpacing('padding', value);
                        }}
                      />
                      <Select
                        className="autoComplete-unit-suffix"
                        style={{ display: 'inline-block' }}
                        defaultValue={curQuantity || 'px'}
                      >
                        <Option value={curQuantity}>{curQuantity}</Option>
                      </Select>
                    </div>
                  )}
                  {!autoComplete && (
                    <Input
                      name="layoutPadding"
                      addonAfter={this.getSelectAfter(curJsonData)}
                      className="layout-item-padding"
                      size="small"
                      defaultValue={this.spacing.padding.top}
                      onChange={(
                        event: React.ChangeEvent<HTMLInputElement>,
                      ) => {
                        const newVal = event.target.value;
                        this.setSpacing('padding', newVal);
                      }}
                    />
                  )}
                  <div className="Style-PaddingAndMargin-input-label">
                    内边距
                  </div>
                </div>
              </div>
            )}
          </div>
          {type !== 'all' && (
            <div className="Style-PaddingAndMargin-custom Style-PaddingAndMargin-custom--padding Style-PaddingAndMargin-custom--margin">
              <SpacingDiagram
                aria-hidden="true"
                className="Style-PaddingAndMargin-diagram"
              />
              <Popover
                content={() => {
                  return (
                    <>
                      {autoComplete && (
                        <div style={{ display: 'flex', minWidth: '160px' }}>
                          <AutoComplete
                            className="ant-input layout-item-padding autoComplete-unit"
                            style={{ display: 'inline-block' }}
                            options={options}
                            allowClear={true}
                            defaultValue={this.spacing.padding.top}
                            onChange={(value: any) => {
                              this.setSpacing('padding', value, 'top');
                            }}
                          />
                          <Select
                            className="autoComplete-unit-suffix"
                            style={{ display: 'inline-block' }}
                            defaultValue={curQuantity || 'px'}
                          >
                            <Option value={curQuantity}>{curQuantity}</Option>
                          </Select>
                        </div>
                      )}
                      {!autoComplete && (
                        <Input
                          name="layoutPaddingTop"
                          addonAfter={this.getSelectAfter(curJsonData)}
                          className="layout-item-padding"
                          size="small"
                          defaultValue={this.spacing.padding.top}
                          onChange={(
                            event: React.ChangeEvent<HTMLInputElement>,
                          ) => {
                            const newVal = event.target.value;
                            this.setSpacing('padding', newVal, 'top');
                          }}
                        />
                      )}
                    </>
                  );
                }}
                title=""
              >
                <div className="Style-PaddingAndMargin-custom-paddingTop">
                  <div className="Style-PaddingAndMargin-value">
                    {this.getStyleVal(this.spacing.padding.top) || '-'}
                  </div>
                </div>
              </Popover>

              <Popover
                content={() => {
                  return (
                    <>
                      {autoComplete && (
                        <div style={{ display: 'flex', minWidth: '160px' }}>
                          <AutoComplete
                            className="ant-input layout-item-padding autoComplete-unit"
                            style={{ display: 'inline-block' }}
                            options={options}
                            allowClear={true}
                            defaultValue={this.spacing.padding.right}
                            onChange={(value: any) => {
                              this.setSpacing('padding', value, 'right');
                            }}
                          />
                          <Select
                            className="autoComplete-unit-suffix"
                            style={{ display: 'inline-block' }}
                            defaultValue={curQuantity || 'px'}
                          >
                            <Option value={curQuantity}>{curQuantity}</Option>
                          </Select>
                        </div>
                      )}
                      {!autoComplete && (
                        <Input
                          name="layoutPaddingTop"
                          addonAfter={this.getSelectAfter(curJsonData)}
                          className="layout-item-padding"
                          size="small"
                          defaultValue={this.spacing.padding.right}
                          onChange={(
                            event: React.ChangeEvent<HTMLInputElement>,
                          ) => {
                            const newVal = event.target.value;
                            this.setSpacing('padding', newVal, 'right');
                          }}
                        />
                      )}
                    </>
                  );
                }}
                title=""
              >
                <div className="Style-PaddingAndMargin-custom-paddingRight">
                  <div className="Style-PaddingAndMargin-value">
                    {this.getStyleVal(this.spacing.padding.right) || '-'}
                  </div>
                </div>
              </Popover>

              <Popover
                content={() => {
                  return (
                    <>
                      {autoComplete && (
                        <div style={{ display: 'flex', minWidth: '160px' }}>
                          <AutoComplete
                            className="ant-input layout-item-padding autoComplete-unit"
                            style={{ display: 'inline-block' }}
                            options={options}
                            allowClear={true}
                            defaultValue={this.spacing.padding.bottom}
                            onChange={(value: any) => {
                              this.setSpacing('padding', value, 'bottom');
                            }}
                          />
                          <Select
                            className="autoComplete-unit-suffix"
                            style={{ display: 'inline-block' }}
                            defaultValue={curQuantity || 'px'}
                          >
                            <Option value={curQuantity}>{curQuantity}</Option>
                          </Select>
                        </div>
                      )}
                      {!autoComplete && (
                        <Input
                          name="layoutPaddingBottom"
                          addonAfter={this.getSelectAfter(curJsonData)}
                          className="layout-item-padding"
                          size="small"
                          defaultValue={this.spacing.padding.bottom}
                          onChange={(
                            event: React.ChangeEvent<HTMLInputElement>,
                          ) => {
                            const newVal = event.target.value;
                            this.setSpacing('padding', newVal, 'bottom');
                          }}
                        />
                      )}
                    </>
                  );
                }}
                title=""
              >
                <div className="Style-PaddingAndMargin-custom-paddingBottom">
                  <div className="Style-PaddingAndMargin-value">
                    {this.getStyleVal(this.spacing.padding.bottom) || '-'}
                  </div>
                </div>
              </Popover>

              <Popover
                content={() => {
                  return (
                    <>
                      {autoComplete && (
                        <div style={{ display: 'flex', minWidth: '160px' }}>
                          <AutoComplete
                            className="ant-input layout-item-padding autoComplete-unit"
                            style={{ display: 'inline-block' }}
                            options={options}
                            allowClear={true}
                            defaultValue={this.spacing.padding.left}
                            onChange={(value: any) => {
                              this.setSpacing('padding', value, 'left');
                            }}
                          />
                          <Select
                            className="autoComplete-unit-suffix"
                            style={{ display: 'inline-block' }}
                            defaultValue={curQuantity || 'px'}
                          >
                            <Option value={curQuantity}>{curQuantity}</Option>
                          </Select>
                        </div>
                      )}
                      {!autoComplete && (
                        <Input
                          name="layoutPaddingLeft"
                          addonAfter={this.getSelectAfter(curJsonData)}
                          className="layout-item-padding"
                          size="small"
                          defaultValue={this.spacing.padding.left}
                          onChange={(
                            event: React.ChangeEvent<HTMLInputElement>,
                          ) => {
                            const newVal = event.target.value;
                            this.setSpacing('padding', newVal, 'left');
                          }}
                        />
                      )}
                    </>
                  );
                }}
                title=""
              >
                <div className="Style-PaddingAndMargin-custom-paddingLeft">
                  <div className="Style-PaddingAndMargin-value">
                    {this.getStyleVal(this.spacing.padding.left) || '-'}
                  </div>
                </div>
              </Popover>

              <Popover
                content={() => {
                  return (
                    <>
                      {autoComplete && (
                        <div style={{ display: 'flex', minWidth: '160px' }}>
                          <AutoComplete
                            className="ant-input layout-item-margin autoComplete-unit"
                            style={{ display: 'inline-block' }}
                            options={options}
                            allowClear={true}
                            defaultValue={this.spacing.margin.top}
                            onChange={(value: any) => {
                              this.setSpacing('margin', value, 'top');
                            }}
                          />
                          <Select
                            className="autoComplete-unit-suffix"
                            style={{ display: 'inline-block' }}
                            defaultValue={curQuantity || 'px'}
                          >
                            <Option value={curQuantity}>{curQuantity}</Option>
                          </Select>
                        </div>
                      )}
                      {!autoComplete && (
                        <Input
                          name="layoutMarginTop"
                          addonAfter={this.getSelectAfter(curJsonData)}
                          className="layout-item-margin"
                          size="small"
                          defaultValue={this.spacing.margin.top}
                          onChange={(
                            event: React.ChangeEvent<HTMLInputElement>,
                          ) => {
                            const newVal = event.target.value;
                            this.setSpacing('margin', newVal, 'top');
                          }}
                        />
                      )}
                    </>
                  );
                }}
                title=""
              >
                <div className="Style-PaddingAndMargin-custom-marginTop">
                  <div className="Style-PaddingAndMargin-value">
                    {this.getStyleVal(this.spacing.margin.top) || '-'}
                  </div>
                </div>
              </Popover>

              <Popover
                content={() => {
                  return (
                    <>
                      {autoComplete && (
                        <div style={{ display: 'flex', minWidth: '160px' }}>
                          <AutoComplete
                            className="ant-input layout-item-margin autoComplete-unit"
                            style={{ display: 'inline-block' }}
                            options={options}
                            allowClear={true}
                            defaultValue={this.spacing.margin.right}
                            onChange={(value: any) => {
                              this.setSpacing('margin', value, 'right');
                            }}
                          />
                          <Select
                            className="autoComplete-unit-suffix"
                            style={{ display: 'inline-block' }}
                            defaultValue={curQuantity || 'px'}
                          >
                            <Option value={curQuantity}>{curQuantity}</Option>
                          </Select>
                        </div>
                      )}
                      {!autoComplete && (
                        <Input
                          name="layoutMarginRight"
                          addonAfter={this.getSelectAfter(curJsonData)}
                          className="layout-item-margin"
                          size="small"
                          defaultValue={this.spacing.margin.right}
                          onChange={(
                            event: React.ChangeEvent<HTMLInputElement>,
                          ) => {
                            const newVal = event.target.value;
                            this.setSpacing('margin', newVal, 'right');
                          }}
                        />
                      )}
                    </>
                  );
                }}
                title=""
              >
                <div className="Style-PaddingAndMargin-custom-marginRight">
                  <div className="Style-PaddingAndMargin-value">
                    {this.getStyleVal(this.spacing.margin.right) || '-'}
                  </div>
                </div>
              </Popover>

              <Popover
                content={() => {
                  return (
                    <>
                      {autoComplete && (
                        <div style={{ display: 'flex', minWidth: '160px' }}>
                          <AutoComplete
                            className="ant-input layout-item-margin autoComplete-unit"
                            style={{ display: 'inline-block' }}
                            options={options}
                            allowClear={true}
                            defaultValue={this.spacing.margin.bottom}
                            onChange={(value: any) => {
                              this.setSpacing('margin', value, 'bottom');
                            }}
                          />
                          <Select
                            className="autoComplete-unit-suffix"
                            style={{ display: 'inline-block' }}
                            defaultValue={curQuantity || 'px'}
                          >
                            <Option value={curQuantity}>{curQuantity}</Option>
                          </Select>
                        </div>
                      )}
                      {!autoComplete && (
                        <Input
                          name="layoutMarginBottom"
                          addonAfter={this.getSelectAfter(curJsonData)}
                          className="layout-item-margin"
                          size="small"
                          defaultValue={this.spacing.margin.bottom}
                          onChange={(
                            event: React.ChangeEvent<HTMLInputElement>,
                          ) => {
                            const newVal = event.target.value;
                            this.setSpacing('margin', newVal, 'bottom');
                          }}
                        />
                      )}
                    </>
                  );
                }}
                title=""
              >
                <div className="Style-PaddingAndMargin-custom-marginBottom">
                  <div className="Style-PaddingAndMargin-value">
                    {this.getStyleVal(this.spacing.margin.bottom) || '-'}
                  </div>
                </div>
              </Popover>

              <Popover
                content={() => {
                  return (
                    <>
                      {autoComplete && (
                        <div style={{ display: 'flex', minWidth: '160px' }}>
                          <AutoComplete
                            className="ant-input layout-item-margin autoComplete-unit"
                            style={{ display: 'inline-block' }}
                            options={options}
                            allowClear={true}
                            defaultValue={this.spacing.margin.left}
                            onChange={(value: any) => {
                              this.setSpacing('margin', value, 'left');
                            }}
                          />
                          <Select
                            className="autoComplete-unit-suffix"
                            style={{ display: 'inline-block' }}
                            defaultValue={curQuantity || 'px'}
                          >
                            <Option value={curQuantity}>{curQuantity}</Option>
                          </Select>
                        </div>
                      )}
                      {!autoComplete && (
                        <Input
                          name="layoutMarginLeft"
                          addonAfter={this.getSelectAfter(curJsonData)}
                          className="layout-item-margin"
                          size="small"
                          defaultValue={this.spacing.margin.left}
                          onChange={(
                            event: React.ChangeEvent<HTMLInputElement>,
                          ) => {
                            const newVal = event.target.value;
                            this.setSpacing('margin', newVal, 'left');
                          }}
                        />
                      )}
                    </>
                  );
                }}
                title=""
              >
                <div className="Style-PaddingAndMargin-custom-marginLeft">
                  <div className="Style-PaddingAndMargin-value">
                    {this.getStyleVal(this.spacing.margin.left) || '-'}
                  </div>
                </div>
              </Popover>
            </div>
          )}
        </div>
      </div>
    );
  }
}

// 注册成一个json-editor渲染器
registerRenderer({
  type: 'padding-margin',
  component: PaddingAndMarginSchema,
});

export default PaddingAndMarginSchema;
