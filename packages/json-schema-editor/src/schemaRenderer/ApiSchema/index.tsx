/*
 * 将 API 配置展开为请求地址、请求方式、请求头和参数四个固定顺序的子节点。
 */

import React from 'react';
import { Tree } from 'antd';
const { TreeNode } = Tree;

import BaseForm from '$components/BaseForm/index';
import { BaseRendererProps } from '$types/index';

/** 按预设顺序生成四个请求子项，为各行分配对应的字段名与索引路径。 */
const ApiSchema = (props: BaseRendererProps) => {
  const { jsonKey, indexRoute, nodeKey, targetJsonSchema } = props;
  const curType = targetJsonSchema.type;

  // Assuming properties: url, method, headers, data
  const urlSchema = targetJsonSchema.properties.url || {};
  const methodSchema = targetJsonSchema.properties.method || {};
  const headersSchema = targetJsonSchema.properties.headers || {};
  const dataSchema = targetJsonSchema.properties.data || {};

  return (
    <TreeNode
      className={`${curType}-schema schema-item-form`}
      id={nodeKey}
      key={nodeKey}
      data-index-route={indexRoute}
      data-json-key={jsonKey}
      title={<BaseForm {...props} />}
    >
      <TreeNode
        className={'api-url-item-schema schema-item-form'}
        id={`${nodeKey}-url`}
        key={`${nodeKey}-url`}
        data-index-route={indexRoute ? `${indexRoute}-0` : '0'}
        data-json-key={'url'}
        title={
          <BaseForm
            {...props}
            indexRoute={indexRoute ? `${indexRoute}-0` : '0'}
            jsonKey={'url'}
            targetJsonSchema={urlSchema}
            parentType={curType}
            nodeKey={`${nodeKey}-url`}
            hideOperaBtn={true}
            keyIsFixed={true}
            typeIsFixed={true}
          />
        }
      />
      <TreeNode
        className={'api-method-item-schema schema-item-form'}
        id={`${nodeKey}-method`}
        key={`${nodeKey}-method`}
        data-index-route={indexRoute ? `${indexRoute}-1` : '1'}
        //jsonKey={'method'}
        title={
          <BaseForm
            {...props}
            indexRoute={indexRoute ? `${indexRoute}-1` : '1'}
            jsonKey={'method'}
            targetJsonSchema={methodSchema}
            parentType={curType}
            nodeKey={`${nodeKey}-method`}
            hideOperaBtn={true}
            keyIsFixed={true}
            typeIsFixed={true}
          />
        }
      />
      <TreeNode
        className={'api-headers-item-schema schema-item-form'}
        id={`${nodeKey}-headers`}
        key={`${nodeKey}-headers`}
        data-index-route={indexRoute ? `${indexRoute}-2` : '2'}
        data-json-key={'headers'}
        title={
          <BaseForm
            {...props}
            indexRoute={indexRoute ? `${indexRoute}-2` : '2'}
            jsonKey={'headers'}
            targetJsonSchema={headersSchema}
            parentType={curType}
            nodeKey={`${nodeKey}-headers`}
            hideOperaBtn={true}
            keyIsFixed={true}
            typeIsFixed={true}
          />
        }
      />
      <TreeNode
        className={'api-data-item-schema schema-item-form'}
        id={`${nodeKey}-data`}
        key={`${nodeKey}-data`}
        data-index-route={indexRoute ? `${indexRoute}-3` : '3'}
        data-json-key={'data'}
        title={
          <BaseForm
            {...props}
            indexRoute={indexRoute ? `${indexRoute}-3` : '3'}
            jsonKey={'data'}
            targetJsonSchema={dataSchema}
            parentType={curType}
            nodeKey={`${nodeKey}-data`}
            hideOperaBtn={true}
            keyIsFixed={true}
            typeIsFixed={true}
          />
        }
      />
    </TreeNode>
  );
};

export default ApiSchema;
