/*
 * 为无需展开子项的字段生成叶子节点，以通用表单作为节点标题。
 */

import React from 'react';
import { Tree } from 'antd';
const { TreeNode } = Tree;
import BaseForm from '$components/BaseForm/index';
import { BaseRendererProps } from '$types/index';

/** 渲染当前字段的表单项（Tree的单项内容） */
const getTreeNodeTitleCont = (props: BaseRendererProps) => (
  <BaseForm {...props} />
);

/** 通用类型渲染组件
 *  可用于渲染：input、boolean、 date、date-time、 time、
 *  url、 textarea、color、number、json
 * */
const GeneralSchema = (props: BaseRendererProps) => {
  const { jsonKey, indexRoute, nodeKey, targetJsonSchema } = props;
  const curType = targetJsonSchema.type;

  return (
    <TreeNode
      className={`${curType}-schema schema-item-form`}
      id={nodeKey}
      key={nodeKey}
      data-index-route={indexRoute}
      data-json-key={jsonKey}
      title={getTreeNodeTitleCont(props)}
    ></TreeNode>
  );
};

export default GeneralSchema;
