/*
 * 将 Braft 富文本编辑器接入可折叠字段，保留编辑选区与撤销历史。
 * 从已有 HTML 恢复编辑状态，仅在正文内容改变且生成的 HTML 不同时写回数据。
 */

import * as React from 'react';
// import { inject, observer } from 'mobx-react';
import { toJS } from 'mobx';
import { BaseRendererProps } from '$types/index';
import { Tooltip } from 'antd';
import { truncate } from '@wibetter/json-utils';
import { catchJsonDataByWebCache } from '$mixins/index';
import {
  DownOutlined,
  EditOutlined,
  EyeOutlined,
  InfoCircleOutlined,
} from '@ant-design/icons';
import { buildStyle } from '$utils/index';
import type { ControlType } from 'braft-editor';
import BraftEditor from './braft';
import Preview from './Preview';
import './index.scss';

interface TextEditorSchemaState {
  isClosed: boolean;
  allControls: ControlType[];
  baseControls: ControlType[];
}

class TextEditorSchema extends React.PureComponent<
  BaseRendererProps,
  TextEditorSchemaState
> {
  private editorState?: ReturnType<typeof BraftEditor.createEditorState>;
  private html?: string;

  /** 初始化折叠状态及完整、精简两套富文本工具栏。 */
  constructor(props: BaseRendererProps) {
    super(props);
    this.state = {
      isClosed: true, // 是否为关闭状态，默认是关闭状态
      allControls: [
        'undo',
        'redo',
        'separator',
        'headings',
        'font-size',
        'line-height', // 备注：行高设置无效（待处理BUG）
        'letter-spacing',
        'separator',
        'text-color',
        'bold',
        'italic',
        'underline',
        'strike-through',
        'separator',
        'superscript',
        'subscript',
        'remove-styles',
        // 'emoji', // 备注：数据库可能不支持emoji格式
        'separator',
        'text-indent',
        'text-align',
        'separator',
        'list-ul',
        'list-ol',
        'blockquote',
        'code',
        'separator',
        'link',
        'separator',
        'media',
        'table',
        'hr',
        // 'clear',
        'separator',
        'fullscreen',
      ],
      baseControls: ['font-size', 'text-color', 'bold', 'italic', 'fullscreen'],
    };
    this.handleEditorChange = this.handleEditorChange.bind(this);
  }

  /** 尝试恢复缓存中的 HTML，宽屏布局下默认展开编辑区。 */
  componentWillMount() {
    const { pageScreen } = this.props.schemaStore || {};
    catchJsonDataByWebCache.call(this);
    if (pageScreen && pageScreen === 'wideScreen') {
      // 大屏幕时默认展开富文本编辑器
      this.setState({
        isClosed: false,
      });
    }
  }

  /** 字段路径改变时重新读取缓存，同一路径切换到宽屏时展开编辑区。 */
  componentWillReceiveProps(nextProps: BaseRendererProps) {
    if (nextProps.keyRoute !== this.props.keyRoute) {
      catchJsonDataByWebCache.call(this, nextProps.keyRoute);
    } else if (
      nextProps.schemaStore.pageScreen !== this.props.schemaStore.pageScreen
    ) {
      if (
        nextProps.schemaStore.pageScreen &&
        nextProps.schemaStore.pageScreen === 'wideScreen'
      ) {
        // 大屏幕时默认展开富文本编辑器
        this.setState({
          isClosed: false,
        });
      }
    }
  }

  /**
   * 保存 Braft 返回的编辑状态以保留选区及撤销历史。只有内容引用变化才转换 HTML，HTML 实际变化后才写入 Store。
   */
  handleEditorChange = (editorState: any) => {
    const { keyRoute, jsonStore } = this.props;
    const { updateFormValueData } = jsonStore || {};
    const contentChanged =
      this.editorState?.getCurrentContent() !== editorState.getCurrentContent();
    this.editorState = editorState;
    if (contentChanged) {
      const html = editorState.toHTML();
      if (html !== this.html) {
        this.html = html;
        if (keyRoute != null) updateFormValueData?.(keyRoute, html);
      }
    }
    this.forceUpdate();
  };

  /** 展开时按需从 HTML 重建编辑状态，保留当前选区和历史记录，按布局选择工具栏。 */
  render() {
    const { schemaStore, jsonStore } = this.props;
    const { pageScreen } = schemaStore || {};
    const { getJSONDataByKeyRoute } = jsonStore || {};
    const { keyRoute, jsonKey, nodeKey, targetJsonSchema } = this.props;
    const { isClosed } = this.state;
    const curJsonData =
      getJSONDataByKeyRoute &&
      keyRoute != null &&
      getJSONDataByKeyRoute(keyRoute); // 从jsonData中获取对应的html内容
    if (!isClosed && (!this.editorState || curJsonData !== this.html)) {
      this.html = curJsonData;
      this.editorState = BraftEditor.createEditorState(curJsonData);
    }
    const readOnly = targetJsonSchema.readOnly || false;
    const { Icon, action } = !isClosed
      ? { Icon: DownOutlined, action: '收起' }
      : readOnly
        ? { Icon: EyeOutlined, action: '查看' }
        : { Icon: EditOutlined, action: '编辑' };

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
            ? 'text-editor-box wide-screen-element-warp'
            : 'text-editor-box mobile-screen-element-warp'
        }
        // key={nodeKey}
        id={nodeKey}
        style={style}
      >
        <button
          type="button"
          className="element-title je-action"
          aria-label={`${action}${targetJsonSchema.title || jsonKey || '富文本'}`}
          aria-expanded={!isClosed}
          onClick={(event) => {
            this.setState({
              isClosed: !isClosed,
            });
            event.preventDefault();
            event.stopPropagation();
          }}
          style={titleStyle}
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
          <Tooltip title={`点击${action}`}>
            <Icon className="close-operate-btn" aria-hidden="true" />
          </Tooltip>
        </button>
        <div
          className={`content-item ${isClosed ? 'closed' : ''}`}
          style={contentStyle}
        >
          <div className="form-item-box">
            {isClosed ? (
              <Preview
                html={curJsonData}
                placeholder={targetJsonSchema.placeholder}
              />
            ) : (
              <BraftEditor
                key={`${nodeKey}-textEditor`}
                controls={
                  pageScreen === 'wideScreen'
                    ? this.state.allControls
                    : this.state.baseControls
                } // allControls baseControls
                media={{
                  accepts: {
                    image:
                      'image/png,image/jpeg,image/gif,image/webp,image/apng,image/svg',
                    video: false,
                    audio: false,
                  },
                  pasteImage: true, // 是否允许粘贴图片到编辑器
                }}
                value={this.editorState}
                readOnly={readOnly}
                placeholder={
                  targetJsonSchema.placeholder ||
                  `请输入${targetJsonSchema.title}`
                }
                lineHeights={[1, 1.2, 1.5, 1.75, 2, 2.5, 3, 4]}
                onChange={this.handleEditorChange}
                onSave={this.handleEditorChange} // 在编辑器获得焦点时按下ctrl+s会执行此方法
              />
            )}
          </div>
        </div>
      </div>
    );
  }
}

export default TextEditorSchema;
