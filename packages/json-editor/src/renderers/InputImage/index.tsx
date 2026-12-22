/*
 * 按字段或编辑器选项配置图片上传地址、请求方法、文件类型和展示方式。
 * 跟踪上传状态，成功时写回响应中的图片地址，失败时提示用户，移除时清空字段。
 */

import * as React from 'react';
// import { inject, observer } from 'mobx-react';
import { registerRenderer } from '$core/factory';
import { toJS } from 'mobx';
import { Tooltip, message, Upload } from 'antd';
import {
  InfoCircleOutlined,
  LoadingOutlined,
  PlusOutlined,
} from '@ant-design/icons';
import { truncate, isArray, isString } from '@wibetter/json-utils';
import { catchJsonDataByWebCache } from '$mixins/index';
import { buildStyle } from '$utils/index';
import { BaseRendererProps } from '$types/index';

interface InputImageSchemaState {
  loading: boolean;
  uploading?: any;
}

class InputImageSchema extends React.PureComponent<
  BaseRendererProps,
  InputImageSchemaState
> {
  /** 初始化上传状态，绑定文件状态变化和移除图片的处理函数。 */
  constructor(props: BaseRendererProps) {
    super(props);
    this.state = {
      loading: false,
      uploading: undefined,
    };
    this.handleImageChange = this.handleImageChange.bind(this);
    this.handleDeleteChange = this.handleDeleteChange.bind(this);
  }

  // 方式1：在class组件中声明静态属性static，且必须是contextType，确保当前组件可以使用全局context中的数据（this.context不为空）
  // static contextType = ThemeContext;

  /** 首次渲染前尝试恢复当前路径上缓存的图片地址。 */
  componentWillMount() {
    catchJsonDataByWebCache.call(this);
  }

  /** 仅在字段路径改变时查询新位置的缓存，避免普通属性更新触发重复恢复。 */
  componentWillReceiveProps(nextProps: BaseRendererProps) {
    if (nextProps.keyRoute !== this.props.keyRoute) {
      catchJsonDataByWebCache.call(this, nextProps.keyRoute);
    }
  }

  /** 跟踪上传进度，成功后保存响应中的图片地址，失败时提示文件名并结束加载。 */
  handleImageChange = (fileInfo: any) => {
    const { keyRoute, jsonStore } = this.props;
    const { updateFormValueData } = jsonStore || {};
    if (fileInfo.file.status === 'uploading') {
      this.setState({
        loading: true,
        uploading: fileInfo.file,
      });
      return;
    }

    if (fileInfo.file.status === 'done') {
      const responseData = fileInfo.file.response || {};
      if (typeof responseData.url === 'string' && responseData.url.trim()) {
        updateFormValueData &&
          keyRoute != null &&
          updateFormValueData(keyRoute, responseData.url);
      } else message.error('上传响应缺少图片地址');
    } else if (fileInfo.file.status === 'error') {
      message.error(`${fileInfo.file.name} 图片上传失败。`);
    }
    this.setState({
      loading: false,
      uploading: undefined,
    });
  };

  /** 向当前路径写入空字符串，清除已保存的图片地址。 */
  handleDeleteChange = () => {
    const { keyRoute, jsonStore } = this.props;
    const { updateFormValueData } = jsonStore || {};
    updateFormValueData &&
      keyRoute != null &&
      updateFormValueData(keyRoute, '');
  };

  /** 将已有地址整理为预览列表，按字段和实例配置选择上传接口及可用操作。 */
  render() {
    const { schemaStore, jsonStore } = this.props;
    const { pageScreen } = schemaStore || {};
    const { getJSONDataByKeyRoute, options: _options } = jsonStore || {};
    const { nodeKey, jsonKey, keyRoute, targetJsonSchema } = this.props;
    const options = _options || {};
    const { loading } = this.state;
    // 从jsonData中获取对应的数值
    const curJsonData = keyRoute != null && getJSONDataByKeyRoute(keyRoute);
    const readOnly = targetJsonSchema.readOnly || false; // 是否只读（默认可编辑）
    // const isRequired = targetJsonSchema.isRequired || false; // 是否必填（默认非必填）
    const urls = Array.isArray(curJsonData)
      ? curJsonData
      : curJsonData
        ? [curJsonData]
        : [];
    const fileList = this.state.uploading
      ? [this.state.uploading]
      : urls.map((file: any, index: number) => {
          if (typeof file !== 'string') return file;
          const name = file.startsWith('data:')
            ? '图片'
            : file.split('?')[0].split('/').pop() || '图片';
          return {
            uid: 'saved-' + index,
            name,
            status: 'done',
            url: file,
            thumbUrl: file,
          };
        });

    const uploadProps = {
      name: 'file', // targetJsonSchema.name || jsonKey || 'imgFile',
      action: targetJsonSchema.uploadAction || options.uploadAction,
      accept:
        targetJsonSchema.accept || options.uploadAccept || '.jpeg,.jpg,.png',
      // multiple: targetJsonSchema.multiple ?? false,
      maxCount: targetJsonSchema.multiple ? targetJsonSchema.maxCount || 1 : 1,
      fileList,
      // showUploadList: false,
      listType: targetJsonSchema.listType ?? 'picture-card',
      withCredentials: true,
      method: targetJsonSchema.uploadMethod || options.uploadMethod || 'POST',
      headers: {
        // authorization: targetJsonSchema.authorization || 'authorization-content', // 会影响默认的图片上传
      },
      onChange: this.handleImageChange,
      onRemove: this.handleDeleteChange,
    };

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
            <Upload {...uploadProps} disabled={readOnly}>
              <button
                style={{
                  border: 0,
                  background: 'none',
                  cursor: 'pointer',
                }}
                type="button"
              >
                {loading ? <LoadingOutlined /> : <PlusOutlined />}
                <div
                  style={{
                    marginTop: 8,
                  }}
                >
                  上传图片
                </div>
              </button>
            </Upload>
          </div>
        </div>
      </div>
    );
  }
}

// 注册成一个json-editor渲染器
registerRenderer({
  type: 'input-image',
  component: InputImageSchema,
});

export default InputImageSchema;
