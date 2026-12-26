/*
 * 在可拖拽的 Schema 树与 JSON 源码之间切换，同步宿主传入的数据、结构锁和变更回调。
 * 跨层级移动字段时记录新旧路径的对应关系，便于数据编辑器恢复字段值。
 */

import * as React from 'react';
import { observer } from 'mobx-react';
import { PlusOutlined } from '@ant-design/icons';
import { Tree, Button, type TreeDataNode } from 'antd';
import ObjectSchema from '$schemaRenderer/ObjectSchema/index';
import MappingRender from '$core/MappingRender';
import JsonView from '$components/JsonView/lazy';
import { schemaRegistry } from '$core/registry';
import {
  getParentIndexRoute,
  getSchemaByIndexRoute,
  isEmptySchema,
  isSameParent,
} from '@wibetter/json-utils';
import type { JSONSchemaEditorProps } from '../../main';
import type JSONSchemaStore from '$store/JSONSchemaStore';
import isEqual from 'lodash/isEqual';
import { saveWebCacheData, getWebCacheData } from '$utils/index';
import EditorThemeProvider from '../../../../../shared/EditorTheme';
import './index.scss';

type Props = JSONSchemaEditorProps & { schemaStore: JSONSchemaStore };

// 注册渲染器（包括宿主扩展）仍可返回 TreeNode，统一在 Tree 入口转为 v6 的 treeData。
// 直接读取元素的 key，避免 React.Children.toArray 重写展开和拖拽使用的节点标识。
function toTreeData(nodes: React.ReactNode): TreeDataNode[] {
  const data: TreeDataNode[] = [];
  React.Children.forEach(nodes, (node) => {
    if (!React.isValidElement<React.ComponentProps<typeof Tree.TreeNode>>(node))
      return;
    const { children, ...props } = node.props;
    if (node.type === React.Fragment) {
      data.push(...toTreeData(children));
      return;
    }
    data.push({
      ...props,
      key: node.key ?? data.length,
      ...(children && { children: toTreeData(children) }),
    });
  });
  return data;
}

class JSONSchema extends React.PureComponent<Props> {
  /** 首次渲染前设置结构锁，再装入初始 Schema 和宿主回调。 */
  constructor(props: Props) {
    super(props);
    const { initJSONSchemaData, initOnChange, setLockStatus } =
      props.schemaStore;

    // 锁定状态由宿主传入，独立于 Schema 数据，首次渲染前即应用到本实例。
    setLockStatus(props.lockStatus);
    // 根据props.data对jsonSchema进行初始化
    if (props.data) {
      initJSONSchemaData(props.data);
    }
    // 记录onChange事件
    if (props.onChange) {
      initOnChange(props.onChange);
    }
  }

  /** 优先同步结构锁，再按需更新外部 Schema 和变更回调，避免切换视图时误提交。 */
  componentDidUpdate(previous: Props) {
    const { schemaStore, lockStatus, data, onChange } = this.props;
    if (lockStatus !== previous.lockStatus)
      schemaStore.setLockStatus(lockStatus);
    if (!isEqual(data, previous.data)) schemaStore.initJSONSchemaData(data);
    if (onChange !== previous.onChange) schemaStore.initOnChange(onChange);
  }

  /**
   * 拖拽开始时查询字段类型描述，对固定节点显示限制提示。
   */
  onDragStart = (eventData: any) => {
    const { node } = eventData;
    const curIndexRoute = node.indexRoute ?? node['data-index-route'];
    const curJsonObj = getSchemaByIndexRoute(
      curIndexRoute,
      this.props.schemaStore.jsonSchema,
    );
    if (!curJsonObj) return;
    const descriptor = schemaRegistry.get(curJsonObj.type);
    if (descriptor?.isFixed) {
      this.props.schemaStore.messageApi.warning('当前元素不支持拖拽哦。');
      return;
    }
  };

  /**
   * 读取拖拽源、目标与落点方向，在一个 Store 事务中完成移动。
   * 跨父级移动成功后，把原位置的缓存关联写到新位置。
   */
  onDrop = (eventData: any) => {
    const { dragNode, node, dropPosition, dropToGap } = eventData;
    const { moveField, indexRoute2keyRoute } = this.props.schemaStore;
    // 从节点属性或 data-index-route 读取索引路径，用空值合并保留有效的索引 0。
    const source = String(
      dragNode.indexRoute ?? dragNode['data-index-route'] ?? '',
    );
    const target = String(node.indexRoute ?? node['data-index-route'] ?? '');
    // 跳过无法定位字段的落点，以及拖到源节点自身或其后代的操作。
    if (
      !source ||
      !target ||
      source === target ||
      target.startsWith(source + '-')
    )
      return;
    // Tree 的 dropPosition 包含目标节点的位置索引。
    // 有上方间隙标记，或间隙位置小于 node.pos 的末段时，插在目标前面。
    const before =
      node.dragOverGapTop ||
      (dropToGap && dropPosition < Number(node.pos?.split('-').pop()));
    // 移动会改变索引路径，跨父级时先取得源字段和目标父级的 key 路径。
    const crossParent = !isSameParent(source, target);
    const oldKey = crossParent ? indexRoute2keyRoute(source) : '';
    const parentKey =
      crossParent && indexRoute2keyRoute(getParentIndexRoute(target));
    const jsonKey = dragNode.jsonKey || dragNode['data-json-key'];
    const type =
      crossParent &&
      getSchemaByIndexRoute(source, this.props.schemaStore.jsonSchema, false)
        ?.type;
    // 移动成功后再写入缓存映射。连续跨父级移动时沿用已记录的来源路径。
    if (moveField(source, target, Boolean(before)) && crossParent) {
      const cached = getWebCacheData(`${oldKey}-${type}`);
      saveWebCacheData(`${parentKey}-${jsonKey}-${type}`, cached || oldKey);
    }
  };

  /**
   * 根据根节点的属性顺序生成首层树节点的默认展开标识。
   */
  catchExpandedKeys = (jsonSchema: any) => {
    const defaultExpandedKeys: string[] = [];
    if (jsonSchema && jsonSchema.propertyOrder && jsonSchema.properties) {
      jsonSchema.propertyOrder.map((key: string, index: number) => {
        /** 1. 获取当前元素的key值 */
        const currentJsonKey = key;
        /** 2. 获取当前元素的json数据对象 */
        const currentSchemaData = jsonSchema.properties[currentJsonKey];
        /** 3. 读取节点类型，用于生成与渲染器一致的展开标识。 */
        const curType = currentSchemaData.type;
        /** 4. 获取当前元素的id，用于做唯一标识 */
        let nodeKey = `${curType}-${currentJsonKey}`; // 使用当前format+jsonKey作为nodeKey
        defaultExpandedKeys.push(nodeKey);
      });
    }
    return defaultExpandedKeys;
  };

  /** 根据数据和视图选项显示空状态、节点树或源码，锁定时禁用拖拽并强制源码只读。 */
  render() {
    const { data, jsonView, jsonViewReadOnly } = this.props;
    const { jsonSchema, schemaChange, lockStatus } = this.props.schemaStore;
    const isEmpty = isEmptySchema(jsonSchema);
    const curType = jsonSchema.type;
    // 对象根节点只展开其子项，其他根类型交给类型映射入口处理。
    return (
      <EditorThemeProvider
        messageStore={this.props.schemaStore}
        className="json-schema-container"
        darkMode={this.props.darkMode ?? this.props.options?.darkMode}
        theme={this.props.theme ?? this.props.options?.theme}
      >
        {!jsonView &&
          curType === 'object' &&
          !jsonSchema.propertyOrder?.length &&
          !lockStatus && (
            <Button
              icon={<PlusOutlined />}
              onClick={() => this.props.schemaStore.addChildJson('')}
            >
              新增字段
            </Button>
          )}
        {!isEmpty && !jsonView && (
          <Tree
            // 结构锁定时关闭整棵树的拖拽入口。
            draggable={!lockStatus}
            // 行间落点可能指向上一行的末级子项，禁止把字段移入固定单位或选项列表。
            allowDrop={({ dropNode }) => !dropNode.disabled}
            selectable={false}
            onDragStart={this.onDragStart}
            onDrop={this.onDrop}
            defaultExpandedKeys={
              curType === 'object' ? this.catchExpandedKeys(jsonSchema) : []
            }
            treeData={toTreeData(
              curType === 'object'
                ? ObjectSchema({
                    ...this.props,
                    parentType: '',
                    jsonKey: '',
                    indexRoute: '',
                    nodeKey: '',
                    targetJsonSchema: jsonSchema,
                    isOnlyShowChild: true,
                  })
                : MappingRender({
                    ...this.props,
                    parentType: '',
                    jsonKey: '',
                    indexRoute: '',
                    nodeKey: 'first-schema',
                    targetJsonSchema: jsonSchema,
                    key: 'schema',
                    isFirstSchema: true,
                  }),
            )}
          />
        )}
        {!isEmpty && jsonView && (
          <JsonView
            root
            kind="schema"
            jsonData={this.props.schemaStore.JSONSchemaObj}
            // 源码提交会替换整棵树，锁定时优先于宿主的源码编辑开关。
            readOnly={lockStatus || (jsonViewReadOnly ?? true)}
            maxLines={25}
            onChange={(value) => {
              // 同文档切换视图时仍可提交，换文档或加锁后忽略旧视图的卸载回调。
              if (
                !this.props.lockStatus &&
                this.props.jsonViewReadOnly !== true &&
                isEqual(this.props.data, data)
              )
                schemaChange(value);
            }}
          />
        )}
        {isEmpty && (
          <p className="json-schema-empty">当前jsonSchema没有数据内容</p>
        )}
      </EditorThemeProvider>
    );
  }
}

export default observer(JSONSchema);
