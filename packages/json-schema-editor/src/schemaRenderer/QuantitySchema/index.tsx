/*
 * 将计量字段拆为数值配置和默认单位选择两行，分别使用基础表单和单位选择表单。
 */

import React from 'react';
import { Tree } from 'antd';
const { TreeNode } = Tree;
import BaseForm from '$components/BaseForm/index';
import SelectForm from '$components/SelectForm/index';
import { BaseRendererProps } from '$types/index';

/** 渲染当前字段的表单项（Tree的单项内容） */
const getTreeNodeTitleCont = (params: BaseRendererProps) => (
  <BaseForm {...params} />
);

/** 用单位选择表单展示 quantity 子项，限制用户只能修改默认单位。 */
const getTypeSelectCont = (params: BaseRendererProps) => (
  <SelectForm {...params} />
);

/** 从属性顺序中定位数值子项，并将单位子项交给专用下拉表单。 */
const QuantitySchema = (props: BaseRendererProps) => {
  const { jsonKey, indexRoute, nodeKey, targetJsonSchema } = props;
  const curType = targetJsonSchema.type;

  /** 获取quantity中的数值对象（默认第一个就是数值对象） */
  const unitJsonKey = targetJsonSchema.propertyOrder[0];
  const unitJsonData = targetJsonSchema.properties[unitJsonKey];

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
      <TreeNode
        className={'quantity-unit-item-schema schema-item-form'}
        id={`${nodeKey}-${unitJsonKey}`}
        key={`${nodeKey}-${unitJsonKey}`}
        data-index-route={indexRoute ? `${indexRoute}-0` : '0'}
        data-json-key={unitJsonKey}
        disabled={true}
        title={getTreeNodeTitleCont({
          ...props,
          indexRoute: indexRoute ? `${indexRoute}-0` : '0',
          jsonKey: unitJsonKey,
          targetJsonSchema: unitJsonData,
          parentType: curType,
          nodeKey: `${nodeKey}-${unitJsonKey}`,
          hideOperaBtn: true,
          showAdvanceBtn: true,
          typeIsFixed: true,
        })}
      ></TreeNode>
      <TreeNode
        className={'quantity-typeSelect-item-schema schema-item-form'}
        id={`${nodeKey}-quantity`}
        key={`${nodeKey}-quantity`}
        data-index-route={indexRoute ? `${indexRoute}-1` : '1'}
        data-json-key={'quantity'}
        disabled={true}
        title={getTypeSelectCont({
          ...props,
          indexRoute: indexRoute ? `${indexRoute}-1` : '1',
          jsonKey: 'quantity',
          targetJsonSchema: targetJsonSchema.properties.quantity,
          parentType: curType,
          nodeKey: `${nodeKey}-quantity`,
        })}
      ></TreeNode>
    </TreeNode>
  );
};

export default QuantitySchema;
