/*
 * 为 Schema 树的节点提供字段名、类型和标题编辑，以及增删、复制、排序和高级配置入口。
 * 结合结构锁、父级容器和类型描述决定各项操作是否可用。
 */

import * as React from 'react';
import { inject, observer } from 'mobx-react';
import { Input, message, Select, Modal, Button, Tooltip } from 'antd';
const { Option } = Select;
import {
  PlusOutlined,
  CloseOutlined,
  CopyOutlined,
  DragOutlined,
  SettingOutlined,
  SortAscendingOutlined,
} from '@ant-design/icons';
import AdvanceConfig from '$components/AdvanceConfig/index';
import {
  getParentIndexRoute,
  getSchemaByIndexRoute as readSchema,
} from '@wibetter/json-utils';
import { objClone, saveWebCacheData } from '$utils/index';
import { schemaRegistry } from '$core/index';
import { normalizeType } from '../../../../../shared/normalizeType';
import { BaseRendererProps } from '$types/index';
import './index.scss';

/**
 * 基本配置
 * 1、关于schema中的特殊属性：
 * 1）isFixed 表示当前元素是固定元素，不可 复制、拖拽和删除等；
 * 2）父元素 isContainer 为false 时，则当前元素不支持 新增、复制、删除和拖拽等操作，高级操作icon 显隐单独控制；
 */

interface BaseFormState {
  showAdvanceConfig: boolean;
}

class BaseForm extends React.PureComponent<BaseRendererProps, BaseFormState> {
  private settings = React.createRef<HTMLButtonElement>();
  closeSettings = () =>
    this.setState({ showAdvanceConfig: false }, () =>
      this.settings.current?.focus(),
    );
  /** 默认收起高级配置面板，并绑定字段编辑和节点操作回调。 */
  constructor(props: BaseRendererProps) {
    super(props);
    this.state = {
      showAdvanceConfig: false,
    };
    this.onAddBtnEvent = this.onAddBtnEvent.bind(this);
    this.onCopyBtnEvent = this.onCopyBtnEvent.bind(this);
    this.onDeleteBtnEvent = this.onDeleteBtnEvent.bind(this);
    this.handleJsonKeyChange = this.handleJsonKeyChange.bind(this);
    this.handleTitleChange = this.handleTitleChange.bind(this);
    this.handleTypeChange = this.handleTypeChange.bind(this);
    this.childElemSort = this.childElemSort.bind(this);
  }

  /** 类型名规范化后仍有变化时，读取新类型的默认结构交给 Store 切换。 */
  handleTypeChange = (newType: string) => {
    const { changeType } = this.props.schemaStore || {};
    const { indexRoute, jsonKey, targetJsonSchema } = this.props;
    if (normalizeType(targetJsonSchema.type) === normalizeType(newType)) return;

    // 优先从 schemaRegistry 获取新类型的默认 schema
    const newTypeData = schemaRegistry.getDefaultSchema(newType);
    changeType(indexRoute, jsonKey, newTypeData, targetJsonSchema);
  };

  /** 忽略未改变的键名，通过同级重名检查后再更新字段键。 */
  handleJsonKeyChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { editJsonKey, isExitJsonKey } = this.props.schemaStore || {};
    const { value } = event.target;
    const { indexRoute, jsonKey } = this.props;
    if (!value.trim()) {
      event.target.value = jsonKey ?? '';
      message.warning('字段名不能为空');
      return;
    }
    if (jsonKey === value) return;
    if (isExitJsonKey(indexRoute, value)) {
      message.warning('当前key已存在，请换一个吧。');
      return;
    }
    editJsonKey(indexRoute, value);
  };

  /** 标题变化时只提交 title，保留字段的其他配置。 */
  handleTitleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { editSchemaData } = this.props.schemaStore || {};
    const { value } = event.target;
    const { indexRoute, jsonKey, targetJsonSchema } = this.props;
    if ((targetJsonSchema.title ?? '') === value) return;
    editSchemaData(indexRoute, jsonKey, { title: value });
  };

  /** 获取所有可用类型列表（去掉嵌套限制，允许所有类型） */
  getAllTypeList = (): string[] => {
    return schemaRegistry.getAllTypes();
  };

  /** 容器内新增子字段，其他节点则在当前行后新增同级字段。 */
  onAddBtnEvent = () => {
    const { addChildJson, addNextJsonData } = this.props.schemaStore || {};
    const { indexRoute, targetJsonSchema } = this.props;

    const curType = targetJsonSchema?.type;
    // 从 schemaRegistry 获取当前类型的描述
    const descriptor = curType ? schemaRegistry.get(curType) : undefined;

    if (descriptor?.isContainer) {
      addChildJson(indexRoute);
    } else {
      addNextJsonData(indexRoute);
    }
  };

  /** 为副本分配新键并记录原字段的缓存路径，再将副本插到当前字段之后。 */
  onCopyBtnEvent = () => {
    // 复制会提前分配字段名并写入缓存，需在这些副作用发生前判断锁定状态。
    if (this.props.schemaStore.lockStatus) return;
    const { indexRoute, targetJsonSchema, jsonKey } = this.props;
    const {
      getSchemaByIndexRoute,
      indexRoute2keyRoute,
      insertJsonData,
      getNewJsonKeyIndex,
    } = this.props.schemaStore || {};
    const newJsonData = objClone(targetJsonSchema);
    const parentIndexRoute = getParentIndexRoute(indexRoute);
    const parentJSONObj = getSchemaByIndexRoute(parentIndexRoute);
    const newJsonKey = getNewJsonKeyIndex(parentJSONObj, jsonKey);
    const curType = targetJsonSchema.type;
    saveWebCacheData(
      `${indexRoute2keyRoute(parentIndexRoute)}-${newJsonKey}-${curType}`,
      indexRoute2keyRoute(indexRoute),
    );
    insertJsonData(indexRoute, newJsonKey, newJsonData);
  };

  /** 将父节点定位所需的路径和当前键名交给 Store，同步移除属性及排序项。 */
  onDeleteBtnEvent = (event: React.MouseEvent<HTMLButtonElement>) => {
    const tree = event.currentTarget.closest('.json-schema-container');
    const buttons = Array.from(
      tree?.querySelectorAll('button.delete-operate') ?? [],
    );
    const position = buttons.indexOf(event.currentTarget);
    requestAnimationFrame(() => {
      const remaining = tree?.querySelectorAll<HTMLButtonElement>(
        'button.delete-operate',
      );
      (
        remaining?.[Math.min(position, remaining.length - 1)] ??
        tree?.querySelector<HTMLButtonElement>('button')
      )?.focus();
    });
    const { jsonKey, indexRoute } = this.props;
    const { deleteJsonByIndex_CurKey } = this.props.schemaStore || {};
    deleteJsonByIndex_CurKey(indexRoute, jsonKey);
  };

  /** 阻止控件内的拖动触发浏览器默认行为或外层树节点的移动。 */
  ignoreDragEvent = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };

  /** 请求 Store 按字段类型重排当前节点的直接子项。 */
  childElemSort = () => {
    const { indexRoute } = this.props;
    const { childElemSort } = this.props.schemaStore || {};
    childElemSort(indexRoute);
  };

  /** 结合节点描述、父级容器和锁定状态，决定哪些输入框与操作按钮可用。 */
  render() {
    // 全局结构锁优先于节点自身的可编辑标记，包括显式允许切换类型的数组 items。
    // 标题与高级设置仍按各类型原有规则展示，解锁后原有的固定字段限制也会保留。
    const { jsonSchema, lockStatus } = this.props.schemaStore;
    const { parentType, indexRoute, jsonKey, nodeKey, targetJsonSchema } =
      this.props;
    const { showAdvanceConfig } = this.state;
    const parentIndexRoute = indexRoute ? getParentIndexRoute(indexRoute) : '';
    const parentSchemaObj = parentIndexRoute
      ? readSchema(parentIndexRoute, jsonSchema)
      : {};
    const parentIsContainer =
      (parentSchemaObj && parentSchemaObj.isContainer) ?? true;

    const curType = targetJsonSchema?.type;

    // 从 schemaRegistry 获取当前类型的描述
    const descriptor = curType ? schemaRegistry.get(curType) : undefined;

    const isFixed = descriptor?.isFixed || false;

    const readOnly = descriptor?.readOnly || false;

    const keyIsFixed =
      this.props.keyIsFixed !== undefined
        ? this.props.keyIsFixed
        : descriptor?.keyIsFixed !== undefined
          ? descriptor.keyIsFixed
          : !parentIsContainer || isFixed;

    const typeIsFixed =
      this.props.typeIsFixed !== undefined
        ? this.props.typeIsFixed
        : descriptor?.typeIsFixed !== undefined
          ? descriptor.typeIsFixed
          : isFixed;

    const titleIsFixed =
      this.props.titleIsFixed !== undefined
        ? this.props.titleIsFixed
        : descriptor?.titleIsFixed !== undefined
          ? descriptor.titleIsFixed
          : isFixed;

    const hideOperaBtn =
      this.props.hideOperaBtn !== undefined
        ? this.props.hideOperaBtn
        : descriptor?.hideOperaBtn !== undefined
          ? descriptor.hideOperaBtn
          : !parentIsContainer;

    // showAdvanceBtn 优先读 props，其次 descriptor，默认 true
    const showAdvanceBtn =
      this.props.showAdvanceBtn !== undefined
        ? this.props.showAdvanceBtn
        : descriptor?.showAdvanceBtn !== undefined
          ? descriptor.showAdvanceBtn
          : true;

    // 获取所有可用类型列表（无限制）
    const currentTypeList = this.getAllTypeList();

    const isContainerElem = descriptor?.isContainer ?? false;

    return (
      <>
        {targetJsonSchema && (
          <div className="base-schema-box" id={nodeKey}>
            <div
              className="key-input-item"
              draggable={!lockStatus}
              onDragStart={this.ignoreDragEvent}
            >
              <Input
                // 切换模式时丢弃未失焦的改名草稿，确保禁用框展示实际字段名。
                key={JSON.stringify([lockStatus, jsonKey])}
                defaultValue={jsonKey || 'key值不存在'}
                disabled={lockStatus || keyIsFixed}
                onBlur={this.handleJsonKeyChange}
              />
            </div>
            <div
              className="type-select-item"
              draggable={!lockStatus}
              onDragStart={this.ignoreDragEvent}
            >
              <Select
                showSearch
                value={descriptor ? normalizeType(curType) : curType}
                style={{ width: 150 }}
                onChange={this.handleTypeChange}
                disabled={lockStatus || typeIsFixed}
                filterOption={(inputValue: string, option: any) => {
                  if (
                    (option &&
                      option.value.includes(normalizeType(inputValue))) ||
                    (option.children &&
                      option.children.indexOf(inputValue) > -1)
                  ) {
                    return true;
                  }
                  return false;
                }}
              >
                {currentTypeList.map((item: string) => (
                  <Option key={item} value={item}>
                    {schemaRegistry.get(item)?.label || item}
                  </Option>
                ))}
              </Select>
            </div>
            <div
              className="title-input-item"
              draggable={!lockStatus}
              onDragStart={this.ignoreDragEvent}
            >
              <Input
                key={targetJsonSchema.title}
                defaultValue={targetJsonSchema.title}
                disabled={titleIsFixed}
                onBlur={this.handleTitleChange}
              />
            </div>
            <div className="operate-item">
              {!lockStatus && !hideOperaBtn && (
                <>
                  {!isFixed && (
                    <Tooltip title="删除">
                      <button
                        type="button"
                        className="je-tree-action operate-btn delete-operate"
                        aria-label={`删除${jsonKey || targetJsonSchema.title || '字段'}`}
                        onClick={this.onDeleteBtnEvent}
                      >
                        <CloseOutlined aria-hidden="true" />
                      </button>
                    </Tooltip>
                  )}
                  <Tooltip
                    title={isContainerElem ? '新增子元素' : '新增同级元素'}
                  >
                    <button
                      type="button"
                      className="je-tree-action operate-btn"
                      aria-label={`新增字段 ${jsonKey || targetJsonSchema.title || '字段'}`}
                      onClick={this.onAddBtnEvent}
                    >
                      <PlusOutlined aria-hidden="true" />
                    </button>
                  </Tooltip>
                  {isContainerElem && (
                    <Tooltip title={'数据项排序'}>
                      <button
                        type="button"
                        className="je-tree-action operate-btn"
                        aria-label={`排序${jsonKey || targetJsonSchema.title || '字段'}`}
                        onClick={this.childElemSort}
                      >
                        <SortAscendingOutlined aria-hidden="true" />
                      </button>
                    </Tooltip>
                  )}
                  {!isFixed && (
                    <>
                      <Tooltip title="复制">
                        <button
                          type="button"
                          className="je-tree-action operate-btn"
                          aria-label={`复制${jsonKey || targetJsonSchema.title || '字段'}`}
                          onClick={this.onCopyBtnEvent}
                        >
                          <CopyOutlined aria-hidden="true" />
                        </button>
                      </Tooltip>
                      <Tooltip title="按住进行拖拽">
                        <DragOutlined className="operate-btn drag-btn" />
                      </Tooltip>
                    </>
                  )}
                </>
              )}
              {showAdvanceBtn && (
                <Tooltip title="高级设置">
                  <button
                    type="button"
                    className="je-tree-action operate-btn"
                    ref={this.settings}
                    aria-label={`高级设置 ${jsonKey || targetJsonSchema.title || '字段'}`}
                    onClick={() => {
                      this.setState({
                        showAdvanceConfig: true,
                      });
                    }}
                  >
                    <SettingOutlined aria-hidden="true" />
                  </button>
                </Tooltip>
              )}
            </div>
            {showAdvanceConfig && (
              <Modal
                open={true}
                title={`高级设置 / 当前字段：${targetJsonSchema.title}(${jsonKey})`}
                width={800}
                onCancel={this.closeSettings}
                footer={[
                  <Button
                    key="submit"
                    type="primary"
                    onClick={this.closeSettings}
                  >
                    保存并关闭
                  </Button>,
                ]}
              >
                <AdvanceConfig
                  {...{
                    indexRoute,
                    jsonKey,
                    targetJsonSchema,
                  }}
                />
              </Modal>
            )}
          </div>
        )}
        {!targetJsonSchema && (
          <div className="base-schema-box">
            <div className="warn-text">{jsonKey}：数据元素为空</div>
          </div>
        )}
      </>
    );
  }
}

export default inject((stores: any) => ({
  schemaStore: stores.schemaStore,
}))(observer(BaseForm));
