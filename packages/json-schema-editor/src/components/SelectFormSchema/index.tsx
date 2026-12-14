import * as React from 'react';
import { inject, observer } from 'mobx-react';
import { Input, Select } from 'antd';
const { Option } = Select;
import { BaseRendererProps } from '$types/index';
import './index.scss';

/** 仅允许编辑计量单位的默认值。 */
class SelectFormSchema extends React.PureComponent<BaseRendererProps> {
  constructor(props: BaseRendererProps) {
    super(props);
    this.typeChange = this.typeChange.bind(this);
  }

  /** 更新默认单位 */
  typeChange = (newType: string) => {
    const { editSchemaData } = this.props.schemaStore || {};
    const { indexRoute, jsonKey, targetJsonSchema } = this.props;
    if (targetJsonSchema.default === newType) return; // default值未改变则直接跳出

    editSchemaData(indexRoute || '', jsonKey, {
      default: newType,
    });
  };

  render() {
    const { nodeKey, targetJsonSchema } = this.props;
    const curType = targetJsonSchema.type;
    const options = targetJsonSchema.options || [];

    return (
      <div className="typeSelect-schema-box" id={nodeKey}>
        <div className="key-input-item">
          <Select
            defaultValue={targetJsonSchema.default}
            onChange={this.typeChange}
          >
            {options.map((optionItem: any, optionIndex: number) => (
              <Option key={optionIndex} value={optionItem.value}>
                {optionItem.label || optionItem.name}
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
}))(observer(SelectFormSchema));
