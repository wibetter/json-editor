/*
 * 提供内外边距的统一编辑与分方向编辑，支持候选值补全和单位显示。
 * 按上、右、下、左的顺序组合 margin 和 padding 字符串，连同 quantity 写回字段。
 */

import * as React from 'react';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import { InfoCircleOutlined } from '@ant-design/icons';
import { Input, Tooltip, Popover, AutoComplete } from 'antd';
import { truncate, isArray } from '@wibetter/json-utils';
import { buildStyle } from '$utils/index';
import FieldRoot from '$components/FieldRoot';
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
    this.spacing.quantity =
      curJsonData?.quantity ?? quantitySchema?.default ?? 'px';
    for (const group of ['margin', 'padding'] as const) {
      const schema = group === 'margin' ? marginSchema : paddingSchema;
      const values = this.expand(curJsonData?.[group] ?? schema?.default ?? 0);
      const [top, right, bottom, left] = values.map((raw) =>
        raw.endsWith(this.spacing.quantity)
          ? raw.slice(0, -this.spacing.quantity.length)
          : raw,
      );
      this.spacing[group] = { top, right, bottom, left };
    }
  };

  private expand(value: unknown) {
    const tokens = String(value)
      .trim()
      .match(/(?:[^\s()]+\([^)]*\)|\S+)/g) ?? ['0'];
    const [top, right = top, bottom = top, left = right] = tokens;
    return tokens.length > 4
      ? Array(4).fill(String(value))
      : [top, right, bottom, left];
  }

  private getStyleVal(value: string) {
    const text = String(value ?? '').trim();
    return /^[-+]?(?:\d+\.?\d*|\.\d+)$/.test(text) && Number(text) !== 0
      ? text + this.spacing.quantity
      : text || 'auto';
  }

  /** 统一模式写入四边，分边模式只修改指定方向。 */
  setSpacing = (
    group: 'margin' | 'padding',
    value: string,
    side?: 'top' | 'right' | 'bottom' | 'left',
  ) => {
    const { keyRoute, jsonStore, targetJsonSchema } = this.props;
    if (targetJsonSchema.readOnly) return;
    const current = jsonStore.getJSONDataByKeyRoute(keyRoute) ?? {};
    const next = this.getStyleVal(value);
    const values = this.expand(
      current[group] ?? targetJsonSchema.properties[group]?.default ?? 0,
    );
    if (side) values[['top', 'right', 'bottom', 'left'].indexOf(side)] = next;
    else values.fill(next);
    jsonStore.updateFormValueData(keyRoute, {
      ...current,
      [group]: values.join(' '),
    });
    this.initSpacing();
    this.setState({ renderAction: !this.state.renderAction });
  };

  /** 在统一编辑和分边编辑间切换，保留已录入的各边数值。 */
  setType = (newVal: string) => {
    this.setState({
      type: newVal,
    });
  };

  /** 根据编辑模式显示统一输入框或盒模型分区控件，按配置提供候选值补全。 */
  render() {
    const { nodeKey, jsonKey, targetJsonSchema, schemaStore, jsonStore } =
      this.props;
    const { pageScreen } = schemaStore || {};
    const { renderAction, type } = this.state;
    this.initSpacing();

    const editorOptions = jsonStore?.options || {};
    let defaultOptions = [];
    if (editorOptions.GlobalOptions && isArray(editorOptions.GlobalOptions)) {
      defaultOptions = editorOptions.GlobalOptions;
    }
    const options = targetJsonSchema.options || defaultOptions; // 是否支持可选项

    const groups = ['margin', 'padding'] as const;
    const sides = ['top', 'bottom', 'left', 'right'] as const;
    const capitalize = (key: string) =>
      key.charAt(0).toUpperCase() + key.slice(1);
    const spacingInput = (
      group: (typeof groups)[number],
      side?: (typeof sides)[number],
    ) => {
      const props = {
        className: `layout-item-${group}`,
        disabled: targetJsonSchema.readOnly,
        value: this.spacing[group][side ?? 'top'],
        suffix: this.spacing.quantity,
      };
      return targetJsonSchema.autoComplete ? (
        <AutoComplete
          {...props}
          options={options}
          allowClear
          onChange={(value) => this.setSpacing(group, value ?? '', side)}
        />
      ) : (
        <Input
          {...props}
          name={`layout${capitalize(group)}${side ? capitalize(side) : ''}`}
          size="small"
          onChange={(event) => this.setSpacing(group, event.target.value, side)}
        />
      );
    };

    return (
      <FieldRoot
        className={`${
          pageScreen === 'wideScreen'
            ? 'wide-screen-element-warp'
            : `mobile-screen-element-warp`
        } ${renderAction ? 'render-mark' : ''}`}
        id={nodeKey}
        // key={nodeKey}
        schema={targetJsonSchema}
      >
        <div
          className="element-title"
          style={buildStyle(targetJsonSchema.titleStyle)}
        >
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
          style={buildStyle(targetJsonSchema.contentStyle)}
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
                {groups.map((group) => (
                  <div key={group} className="Style-PaddingAndMargin-input">
                    {spacingInput(group)}
                    <div className="Style-PaddingAndMargin-input-label">
                      {group === 'margin' ? '外边距' : '内边距'}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          {type !== 'all' && (
            <div className="Style-PaddingAndMargin-custom Style-PaddingAndMargin-custom--padding Style-PaddingAndMargin-custom--margin">
              <SpacingDiagram
                aria-hidden="true"
                className="Style-PaddingAndMargin-diagram"
              />
              {groups.map((group) =>
                sides.map((side) => {
                  const field = group + capitalize(side);
                  return (
                    <Popover
                      key={field}
                      content={() => spacingInput(group, side)}
                    >
                      <div className={`Style-PaddingAndMargin-custom-${field}`}>
                        <div className="Style-PaddingAndMargin-value">
                          {this.getStyleVal(this.spacing[group][side])}
                        </div>
                      </div>
                    </Popover>
                  );
                }),
              )}
            </div>
          )}
        </div>
      </FieldRoot>
    );
  }
}

// 注册成一个json-editor渲染器
registerRenderer({
  type: 'padding-margin',
  component: PaddingAndMarginSchema,
});

export default PaddingAndMarginSchema;
