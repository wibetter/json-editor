/*
 * 为数组构建固定的 items 节点，根据元素类型展开对象属性或选择项列表。
 */

import React from 'react';
import { Tree } from 'antd';
const { TreeNode } = Tree;

import BaseForm from '$components/BaseForm/index';
import { OPTION_NODE_TYPES } from '$core/schema';
import { renderOptionNodes } from '$schemaRenderer/SelectSchema/index';
import MappingRender from '$core/MappingRender';
import { BaseRendererProps } from '$types/index';

/** 渲染当前字段的表单项（Tree的单项内容） */
const getTreeNodeTitleCont = (params: BaseRendererProps) => (
  <BaseForm {...params} />
);

/** 渲染properties中的元素
 *  通过遍历propertyOrder有序的获取key值，
 *  再根据key值从properties中获取对应的json数据，
 *  parentIndexRoute用于拼接当前元素的完整索引路径。
 * */
const propertiesRender = (params: BaseRendererProps) => {
  const {
    propertyOrder,
    properties,
    parentIndexRoute,
    parentNodeKey,
    parentType,
  } = params;

  return propertyOrder.map((key: string, index: number) => {
    /** 1. 获取当前元素的路径值 */
    const currentIndexRoute = parentIndexRoute
      ? `${parentIndexRoute}-${index}`
      : `${index}`;
    /** 2. 获取当前元素的key值 */
    const currentJsonKey = key;
    /** 3. 获取当前元素的json数据对象 */
    const currentSchemaData = properties[currentJsonKey];
    /** 4. 判断是否是容器类型元素，如果是则禁止选中 */
    const curType = currentSchemaData.type;
    /** 5. 获取当前元素的id，用于做唯一标识 */
    const nodeKey = `${
      parentNodeKey ? `${parentNodeKey}-` : ''
    }${curType}-${currentJsonKey}`;

    return MappingRender({
      ...params,
      parentType,
      jsonKey: currentJsonKey,
      indexRoute: currentIndexRoute,
      key: nodeKey,
      nodeKey,
      targetJsonSchema: currentSchemaData,
    });
  });
};

/** 将 items 显示为固定节点，允许切换元素类型，并按类型追加属性行或选项行。 */
const itemsRender = (props: BaseRendererProps) => {
  const { parentType, jsonKey, indexRoute, nodeKey, targetJsonSchema } = props;

  return (
    <TreeNode
      className={'array-item-schema schema-item-form'}
      id={nodeKey}
      key={nodeKey}
      //indexRoute={indexRoute}
      data-json-key={jsonKey}
      disabled={true}
      title={getTreeNodeTitleCont({
        ...props,
        indexRoute,
        jsonKey,
        targetJsonSchema,
        parentType,
        nodeKey,
        isFixed: true,
        typeIsFixed: false,
      })}
    >
      {/* 数组元素直接使用选择类型时，复用其选项行，保留 items 自身的字段限制。 */}
      {OPTION_NODE_TYPES.has(targetJsonSchema.type) && renderOptionNodes(props)}
      {targetJsonSchema.type === 'object' &&
        propertiesRender({
          ...props,
          propertyOrder: targetJsonSchema.propertyOrder,
          properties: targetJsonSchema.properties,
          parentIndexRoute: indexRoute,
          parentNodeKey: nodeKey,
          parentType,
        })}
    </TreeNode>
  );
};

/** 将 items 作为数组的第一个子节点，使用索引 0 拼接其路径。 */
const ArraySchema = (props: BaseRendererProps) => {
  const { jsonKey, indexRoute, nodeKey, targetJsonSchema } = props;
  const curType = targetJsonSchema.type;

  // 获取items的index路径值
  const currentIndexRoute = indexRoute ? `${indexRoute}-0` : '0';
  // 获取items的jsonKey
  const itemsJsonKey = 'items';
  // 获取items的key路径
  const curNodeKey = nodeKey ? `${nodeKey}-${itemsJsonKey}` : itemsJsonKey;
  const items = targetJsonSchema[itemsJsonKey] || {};

  return (
    <TreeNode
      className={`${curType}-schema schema-item-form`}
      id={nodeKey}
      key={nodeKey}
      data-index-route={indexRoute}
      data-json-key={jsonKey}
      title={getTreeNodeTitleCont({
        ...props,
      })}
    >
      {itemsRender({
        ...props,
        parentType: 'array',
        jsonKey: itemsJsonKey,
        indexRoute: currentIndexRoute,
        nodeKey: curNodeKey,
        targetJsonSchema: items,
      })}
    </TreeNode>
  );
};

export default ArraySchema;
