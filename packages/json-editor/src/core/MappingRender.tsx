/*
 * 根据字段显隐条件、动态类型和注册表选择渲染器，未匹配时只展示字段诊断。
 * 为每个字段建立独立的 MobX 观察范围，递归渲染子项时沿用当前编辑器的 Store。
 */

import React from 'react';
import { observer } from 'mobx-react';
import { createFieldEvaluator } from '../formula';
import { isString, nameToKeyRoute } from '@wibetter/json-utils';
// import {omit} from 'lodash';
// 导入内置的渲染器
import '$renderers/index';
// 导入自定义渲染器
import '$customRenderers/index';
import { getRenderer, loadRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';

/** 根据当前类型选择对应的组件进行渲染 */
const MappingRender = (props: BaseRendererProps): React.ReactElement | null => {
  const { schemaStore, jsonStore, nodeKey, targetJsonSchema, rendererType } =
    props;
  if (!targetJsonSchema) return null;
  const { onShow, typeOn } = targetJsonSchema;

  // 只替换数据路径。渲染器、缓存和子项共用它，Schema 定位仍用原来的 indexRoute。
  const keyRoute = nameToKeyRoute(targetJsonSchema.name) || props.keyRoute;
  const evaluate = createFieldEvaluator(jsonStore, keyRoute);
  if (isString(onShow) && onShow && !evaluate(onShow)) return null;
  const curType =
    rendererType || (typeOn ? evaluate(typeOn) : targetJsonSchema.type);
  const JSONEditorFormSchema = getRenderer(curType);
  if (!JSONEditorFormSchema) {
    return loadRenderer({ type: curType }, keyRoute);
  }

  const newProps: BaseRendererProps = {
    ...props,
    keyRoute,
    key: nodeKey,
    /** 子字段沿用父级的两个 Store，递归分派时为每个节点创建独立的观察范围。 */
    renderChild: (thisProps: BaseRendererProps) =>
      renderField({
        ...thisProps,
        targetJsonSchema: targetJsonSchema.readOnly
          ? { ...thisProps.targetJsonSchema, readOnly: true }
          : thisProps.targetJsonSchema,
        schemaStore,
        jsonStore,
      }),
  };

  return <JSONEditorFormSchema {...newProps} />;
};

const ObservedField = observer(MappingRender);

/**
 * 按稳定的 nodeKey 渲染带 MobX 观察的字段。每个字段独立订阅渲染时读取的数据。
 */
export default function renderField(props: BaseRendererProps) {
  return <ObservedField key={props.nodeKey} {...props} />;
}
