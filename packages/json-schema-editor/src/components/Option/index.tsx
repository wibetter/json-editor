/*
 * 编辑选择类字段的单个选项，检查标签是否重复，处理对象值的 JSON 转换和行内增删复制。
 */

import * as React from 'react';
import { inject, observer } from 'mobx-react';
import { Input, message, Select, Tooltip } from 'antd';
import { PlusOutlined, CloseOutlined, CopyOutlined } from '@ant-design/icons';
import { isArray, isObject, isString } from '@wibetter/json-utils';
import { BaseRendererProps } from '$types/index';
import './index.scss';

class Option extends React.PureComponent<BaseRendererProps> {
  /** 绑定当前选项的标签、值及行内操作回调。 */
  constructor(props: BaseRendererProps) {
    super(props);
    // 这边绑定是必要的，这样 `this` 才能在回调函数中使用
    this.onAddBtnEvent = this.onAddBtnEvent.bind(this);
    this.onCopyBtnEvent = this.onCopyBtnEvent.bind(this);
    this.onDeleteBtnEvent = this.onDeleteBtnEvent.bind(this);
    this.handleLabelChange = this.handleLabelChange.bind(this);
    this.handleValueChange = this.handleValueChange.bind(this);
  }

  /** 检查新标签是否已被当前字段的其他选项使用，重名时提示并跳过写入。 */
  handleLabelChange = (event: any) => {
    const { isExitOptionLabel, updateOptionLabel } =
      this.props.schemaStore || {};
    const { value } = event.target;
    const { indexRoute, optionIndex, optionLabel } = this.props;
    if (value !== optionLabel) {
      if (isExitOptionLabel(indexRoute, value)) {
        message.warning('对不起，存在相同的Label值，请重新设置。');
      } else {
        updateOptionLabel(indexRoute, optionIndex, value);
      }
    }
  };

  optionType = (value: any) =>
    Array.isArray(value) ? 'array' : value === null ? 'null' : typeof value;
  optionText = (value: any) =>
    typeof value === 'string' ? value : (JSON.stringify(value) ?? '');

  handleValueChange = (event: any) => {
    const { indexRoute, optionIndex, optionValue, schemaStore } = this.props;
    const text = event.target.value;
    if (text === this.optionText(optionValue)) return;
    const type = this.optionType(optionValue);
    try {
      const parsed = type === 'string' ? text : JSON.parse(text);
      if (
        this.optionType(parsed) !== type ||
        (type === 'number' && !Number.isFinite(parsed))
      )
        throw new Error();
      schemaStore.updateOptionValue(indexRoute, optionIndex, parsed);
    } catch {
      event.target.value = this.optionText(optionValue);
      message.warning('请输入有效的 ' + type + ' 值');
    }
  };

  changeValueType = (type: string) => {
    const { indexRoute, optionIndex, optionValue, schemaStore } = this.props;
    const text = this.optionText(optionValue);
    const initial: Record<string, unknown> = {
      number: 0,
      boolean: false,
      array: [],
      object: {},
      string: text,
      null: null,
    };
    let value = initial[type];
    try {
      const parsed = JSON.parse(text);
      if (this.optionType(parsed) === type) value = parsed;
    } catch {
      /* 使用所选类型的初值 */
    }
    schemaStore.updateOptionValue(indexRoute, optionIndex, value);
  };

  /** 在当前行后新增选项，初始标签与选项值由 Store 生成。 */
  onAddBtnEvent = () => {
    const { addOptionItem } = this.props.schemaStore || {};
    const { indexRoute, optionIndex } = this.props;
    addOptionItem(indexRoute, optionIndex); // 新增枚举值
  };

  /** 将当前选项的索引交给 Store，生成带新标签的副本。 */
  onCopyBtnEvent = () => {
    const { copyOptionItem } = this.props.schemaStore || {};
    const { indexRoute, optionIndex } = this.props;
    copyOptionItem(indexRoute, optionIndex); // copy枚举值
  };

  /** 删除当前选项。清空后由选择类型渲染器展示新增首项的入口。 */
  onDeleteBtnEvent = () => {
    const { indexRoute, optionIndex, schemaStore } = this.props;
    schemaStore.deleteOptionItem(indexRoute, optionIndex);
  };

  /** 展示选项标签和值，并根据结构锁决定是否提供复制入口。 */
  render() {
    // 选项属于字段的可配置数据，锁定后保留增删和编辑，继续限制类型切换与复制。
    const { lockStatus } = this.props.schemaStore;
    const { optionLabel, optionValue } = this.props;

    const curOptionValue = this.optionText(optionValue);
    return (
      <div className="option-schema-box" id={optionLabel}>
        <div className="key-input-item">
          <Input
            key={this.optionType(optionValue) + curOptionValue}
            defaultValue={curOptionValue}
            onPressEnter={this.handleValueChange}
            onBlur={this.handleValueChange}
          />
        </div>
        <div className="type-select-item">
          <Select
            value={this.optionType(optionValue)}
            onChange={this.changeValueType}
            style={{ width: 120 }}
            disabled={lockStatus}
          >
            {['string', 'number', 'boolean', 'object', 'array', 'null'].map(
              (type) => (
                <Select.Option key={type} value={type}>
                  {type}
                </Select.Option>
              ),
            )}
          </Select>
        </div>
        <div className="title-input-item">
          <Input
            key={optionLabel}
            defaultValue={optionLabel}
            onPressEnter={this.handleLabelChange}
            onBlur={this.handleLabelChange}
          />
        </div>
        <div className="operate-item">
          <Tooltip title="删除选项">
            <CloseOutlined
              aria-label="删除选项"
              className="operate-btn delete-operate"
              onClick={this.onDeleteBtnEvent}
            />
          </Tooltip>
          <Tooltip title="新增可选项">
            <PlusOutlined
              aria-label="新增可选项"
              className="operate-btn"
              onClick={this.onAddBtnEvent}
            />
          </Tooltip>
          {!lockStatus && (
            <Tooltip title="复制">
              <CopyOutlined
                className="operate-btn"
                onClick={this.onCopyBtnEvent}
              />
            </Tooltip>
          )}
        </div>
      </div>
    );
  }
}

export default inject((stores: any) => ({
  schemaStore: stores.schemaStore,
}))(observer(Option));
