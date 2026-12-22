/*
 * 为选择类字段生成选项子节点，保留空列表的新增入口，并跳过由宿主解析的动态选项源。
 */

import React from 'react';
import { Button, Tree } from 'antd';
const { TreeNode } = Tree;
import BaseForm from '$components/BaseForm/index';
import Option from '$components/Option/index';
import { BaseRendererProps } from '$types/index';

/** 渲染当前字段的表单项（Tree的单项内容） */
const getTreeNodeTitleCont = (params: any) => <BaseForm {...params} />;

/**
 * 普通选择字段与数组的选择型 items 共用选项行。indexRoute 始终指向持有 options 的字段，
 * 独立根字段保留空路径，避免按下标 0 进入选项数组本身。
 */
export const renderOptionNodes = (props: BaseRendererProps) => {
  const { indexRoute, nodeKey, targetJsonSchema, schemaStore } = props;
  const { type, options } = targetJsonSchema;
  // 动态选项源由宿主负责解析，不能用静态列表覆盖。
  if (options != null && !Array.isArray(options)) return null;

  // 空列表没有可挂载「新增」按钮的选项行，保留独立入口，允许删除最后一项后原地重建。
  if (!options?.length) {
    return (
      <TreeNode
        key={`${nodeKey}-empty-options`}
        disabled
        title={
          <Button
            type="link"
            size="small"
            onClick={() => schemaStore.addOptionItem(indexRoute)}
          >
            新增可选项
          </Button>
        }
      />
    );
  }

  return options.map((optionItem: any, optionIndex: number) => {
    // 旧数据用 name 存放显示文本，沿用原节点标识以保留其他行的输入状态。
    const optionLabel = optionItem.label || optionItem.name;
    const optionNodeKey = `${nodeKey}${type}-${optionLabel}`;
    return (
      <TreeNode
        className="enum-item-schema schema-item-form"
        id={optionNodeKey}
        key={optionNodeKey}
        data-indexRoute={indexRoute}
        disabled
        title={
          <Option
            {...props}
            optionIndex={optionIndex}
            optionLabel={optionLabel}
            optionValue={optionItem.value}
            optionNodeKey={optionNodeKey}
          />
        }
      />
    );
  });
};

/** 用基础表单显示字段自身，在其下挂载可编辑的静态选项行。 */
const SelectSchema = (props: BaseRendererProps) => {
  const { jsonKey, indexRoute, nodeKey, targetJsonSchema } = props;
  const curType = targetJsonSchema.type;

  return (
    <TreeNode
      className={`${curType}-schema schema-item-form`}
      id={nodeKey}
      key={nodeKey}
      data-indexRoute={indexRoute || '0'}
      data-jsonKey={jsonKey}
      title={getTreeNodeTitleCont({
        ...props,
      })}
    >
      {renderOptionNodes(props)}
    </TreeNode>
  );
};

export default SelectSchema;
