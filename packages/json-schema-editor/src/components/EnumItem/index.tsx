/*
 * 在树中编辑枚举键和显示文本，校验重名并在删除时保留至少一个可选项。
 */

import * as React from 'react';
import { inject, observer } from 'mobx-react';
import { Input, message, Select, Tooltip } from 'antd';
const { Option } = Select;
import { PlusOutlined, CloseOutlined, CopyOutlined } from '@ant-design/icons';
import { BaseRendererProps } from '$types/index';
import './index.scss';

class EnumItem extends React.PureComponent<BaseRendererProps> {
  /** 绑定当前枚举行的键值编辑、增删和复制操作。 */
  constructor(props: BaseRendererProps) {
    super(props);
    // 这边绑定是必要的，这样 `this` 才能在回调函数中使用
    this.onAddBtnEvent = this.onAddBtnEvent.bind(this);
    this.onCopyBtnEvent = this.onCopyBtnEvent.bind(this);
    this.onDeleteBtnEvent = this.onDeleteBtnEvent.bind(this);
    this.handleEnumKeyChange = this.handleEnumKeyChange.bind(this);
    this.handleEnumTextChange = this.handleEnumTextChange.bind(this);
  }

  /** 校验新键与其他枚举项是否重名，通过后更新当前项。 */
  handleEnumKeyChange = (event: any) => {
    const { value } = event.target;
    const { indexRoute, enumIndex, enumKey } = this.props;
    const { isExitEnumKey, updateEnumKey } = this.props.schemaStore || {};
    if (value !== enumKey) {
      if (isExitEnumKey(indexRoute, enumIndex, value)) {
        message.warning('对不起，存在相同的key值，请重新编辑。');
      } else {
        updateEnumKey(indexRoute, enumIndex, value); // 更新枚举值
      }
    }
  };

  /** 显示文本变化时按行号更新枚举说明，保留原有枚举键。 */
  handleEnumTextChange = (event: any) => {
    const { value } = event.target;
    const { indexRoute, enumIndex, enumText } = this.props;
    const { updateEnumText } = this.props.schemaStore || {};
    if (value !== enumText) {
      updateEnumText(indexRoute, enumIndex, value); // 更新枚举值
    }
  };

  /** 在当前枚举行后追加一对新的枚举键与显示文本。 */
  onAddBtnEvent = () => {
    const { indexRoute, enumIndex } = this.props;
    const { addEnumItem } = this.props.schemaStore || {};
    addEnumItem(indexRoute, enumIndex); // 新增枚举值
  };

  /** 以当前枚举行作为模板，请求 Store 插入副本。 */
  onCopyBtnEvent = () => {
    const { indexRoute, enumIndex } = this.props;
    const { copyEnumItem } = this.props.schemaStore || {};
    copyEnumItem(indexRoute, enumIndex); // copy枚举值
  };

  /** 删除选中的枚举项，列表只剩一项时给出保留提示。 */
  onDeleteBtnEvent = () => {
    const { getSchemaByIndexRoute, deleteEnumItem } =
      this.props.schemaStore || {};
    const { indexRoute, enumIndex } = this.props;
    const itemJSONObj = getSchemaByIndexRoute(indexRoute);
    if (itemJSONObj.enum && itemJSONObj.enum.length > 1) {
      deleteEnumItem(indexRoute, enumIndex); // 删除指定位置的枚举值
    } else {
      message.warning('删除失败，请至少保留一个可选项。');
    }
  };

  /** 显示枚举键和说明输入框，结构锁定时仍允许编辑和增删枚举值。 */
  render() {
    // 枚举项属于字段的可配置数据，锁定后保留增删和编辑，继续限制类型切换与复制。
    const { lockStatus } = this.props.schemaStore;
    const { enumKey, enumText, enumNodeKey } = this.props;

    return (
      <div className="enum-schema-box" id={enumNodeKey}>
        <div className="key-input-item">
          <Input
            defaultValue={enumKey}
            onPressEnter={this.handleEnumKeyChange}
            onBlur={this.handleEnumKeyChange}
          />
        </div>
        <div className="type-select-item">
          <Select
            defaultValue="string"
            style={{ width: 120 }}
            disabled={lockStatus}
          >
            <Option key="string" value="string">
              string
            </Option>
          </Select>
        </div>
        <div className="title-input-item">
          <Input
            defaultValue={enumText}
            onPressEnter={this.handleEnumTextChange}
            onBlur={this.handleEnumTextChange}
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
}))(observer(EnumItem));
