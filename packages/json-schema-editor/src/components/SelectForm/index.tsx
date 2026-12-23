/*
 * 为计量字段提供默认单位选择行，固定展示单位子项的类型和标题。
 */

import * as React from 'react';
import { inject, observer } from 'mobx-react';
import { Input, Select } from 'antd';
const { Option } = Select;
import { BaseRendererProps } from '$types/index';
import './index.scss';

/** 仅允许编辑计量单位的默认值。 */
class SelectForm extends React.PureComponent<BaseRendererProps> {
  /** 将默认单位切换回调绑定到当前节点。 */
  constructor(props: BaseRendererProps) {
    super(props);
    this.typeChange = this.typeChange.bind(this);
  }

  /** 所选单位发生变化时，只更新单位子项的 default 属性。 */
  typeChange = (newType: string) => {
    const { editSchemaData } = this.props.schemaStore || {};
    const { indexRoute, jsonKey, targetJsonSchema } = this.props;
    if (targetJsonSchema.default === newType) return; // default值未改变则直接跳出

    editSchemaData(indexRoute || '', jsonKey, {
      default: newType,
    });
  };

  /** 根据选项列表生成单位下拉框，同时只读显示字段类型和标题。 */
  render() {
    const { nodeKey, targetJsonSchema } = this.props;
    const curType = targetJsonSchema.type;
    const options = Array.isArray(targetJsonSchema.options)
      ? targetJsonSchema.options
      : [];

    return (
      <div className="typeSelect-schema-box" id={nodeKey}>
        <div className="key-input-item">
          <Select
            defaultValue={targetJsonSchema.default}
            onChange={this.typeChange}
          >
            {options.map((optionItem: any, optionIndex: number) => (
              <Option key={optionIndex} value={optionItem.value}>
                {optionItem.label}
              </Option>
            ))}
          </Select>
        </div>
        <div className="type-select-item">
          <Select defaultValue={curType} style={{ width: 120 }} disabled={true}>
            <Option key={curType} value={curType}>
              {curType}
            </Option>
          </Select>
        </div>
        <div className="title-input-item">
          <Input defaultValue={targetJsonSchema.title} disabled={true} />
        </div>
        <div className="operate-item">&nbsp;</div>
      </div>
    );
  }
}

export default inject((stores: any) => ({
  schemaStore: stores.schemaStore,
}))(observer(SelectForm));
