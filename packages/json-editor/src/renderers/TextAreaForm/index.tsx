/*
 * 提供多行文本编辑，按字段配置显示默认内容、占位提示和只读状态。
 * 在回车或失焦时提取文本并写回当前数据路径。
 */

import DraftInput from '$components/DraftInput';
import * as React from 'react';
// import { inject, observer } from 'mobx-react';
import { registerRenderer } from '$core/factory';
import { toJS } from 'mobx';
import { BaseRendererProps } from '$types/index';
import { truncate } from '@wibetter/json-utils';
import { InfoCircleOutlined } from '@ant-design/icons';
import { Input, Tooltip } from 'antd';
const { TextArea } = Input;
import { catchJsonDataByWebCache } from '$mixins/index';
import { buildStyle } from '$utils/index';

class TextAreaFormSchema extends React.PureComponent<BaseRendererProps> {
  /** 将多行文本的值变更回调绑定到当前字段实例。 */
  constructor(props: BaseRendererProps) {
    super(props);
    this.handleValueChange = this.handleValueChange.bind(this);
  }

  /** 首次渲染前按编辑器标识、路径和类型尝试恢复多行文本字段的缓存值。 */
  componentWillMount() {
    catchJsonDataByWebCache.call(this);
  }

  /** 仅在字段路径改变时查询新位置的缓存，避免普通属性更新触发重复恢复。 */
  componentWillReceiveProps(nextProps: BaseRendererProps) {
    if (nextProps.keyRoute !== this.props.keyRoute) {
      catchJsonDataByWebCache.call(this, nextProps.keyRoute);
    }
  }

  /** 在回车或失焦时读取完整的多行文本并提交到当前路径。 */
  handleValueChange = (event: any) => {
    const { keyRoute, jsonStore } = this.props;
    const { updateFormValueData } = jsonStore || {};
    const { value } = event.target;
    updateFormValueData &&
      keyRoute != null &&
      updateFormValueData(keyRoute, value); // 更新数值
  };

  /** 使用字段内容或默认文本初始化多行输入框，应用只读状态和占位提示。 */
  render() {
    const { schemaStore, jsonStore } = this.props;
    const { pageScreen } = schemaStore || {};
    const { readField = jsonStore?.getJSONDataByKeyRoute } = jsonStore || {};
    const { keyRoute, jsonKey, nodeKey, targetJsonSchema } = this.props;
    // 从jsonData中获取对应的数值
    const curJsonData = readField && keyRoute != null && readField(keyRoute);
    const readOnly = targetJsonSchema.readOnly || false; // 是否只读（默认可编辑）
    const isRequired = targetJsonSchema.isRequired || false; // 是否必填（默认非必填）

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
            ? 'wide-screen-element-warp container-warp'
            : 'mobile-screen-element-warp'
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
          <div className="form-item-box">
            <DraftInput
              multiline
              style={{ display: 'inline-block' }}
              rows={4}
              disabled={readOnly}
              required={isRequired}
              placeholder={
                targetJsonSchema.placeholder ||
                `请输入${targetJsonSchema.title}`
              }
              value={curJsonData ?? targetJsonSchema.default}
              commit={this.handleValueChange}
            />
          </div>
        </div>
      </div>
    );
  }
}

// 注册成一个json-editor渲染器
registerRenderer({
  type: 'textarea',
  component: TextAreaFormSchema,
});

export default TextAreaFormSchema;
