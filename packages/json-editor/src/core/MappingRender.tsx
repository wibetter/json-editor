import React from 'react';
import { observer } from 'mobx-react';
import { expressionScope } from './expressionScope';
import { evalExpression } from '../utils/expression';
import { getParentKeyRoute, isString } from '@wibetter/json-utils';
// import {omit} from 'lodash';
// 导入内置的渲染器
import '$renderers/index';
// 导入自定义渲染器
import '$customRenderers/index';
import { renderersMap } from '$core/factory';
import InputFormSchema from '$renderers/InputForm';
import { BaseRendererProps } from '$types/index';

/** 根据当前类型选择对应的组件进行渲染 */
const MappingRender = (props: BaseRendererProps): React.ReactElement | null => {
  const {
    schemaStore,
    jsonStore,
    nodeKey,
    keyRoute,
    targetJsonSchema,
    rendererType,
  } = props;
  if (!targetJsonSchema) return null;
  const { onShow, typeOn } = targetJsonSchema;
  if (onShow === false || onShow === 'false') return null;

  let context: any;
  /**
   * 首次遇到表达式时构造根数据和直接父级数据的作用域，同一次渲染的显隐与类型判断可共用它。
   * 优先从可订阅的 Store 读取路径，兼容仅提供快照接口的 Store。
   */
  const evaluate = (expression: string) => {
    if (!context) {
      const read = jsonStore?.readField;
      const parentRoute = keyRoute && getParentKeyRoute(keyRoute);
      const root = read ? read('') : jsonStore?.JSONEditorObj;
      const parent = parentRoute
        ? (read || jsonStore?.getJSONDataByKeyRoute)?.(parentRoute)
        : undefined;
      context = expressionScope(root, parent);
    }
    return evalExpression(expression, context);
  };

  if (isString(onShow) && onShow && !evaluate(onShow)) return null;
  const curType =
    rendererType || (typeOn ? evaluate(typeOn) : targetJsonSchema.type);
  let curNodeKey = nodeKey;

  const newProps: BaseRendererProps = {
    ...props,
    nodeKey: curNodeKey,
    key: curNodeKey,
    renderChild: (thisProps: BaseRendererProps) =>
      renderField({
        ...thisProps,
        schemaStore,
        jsonStore,
      }),
  };

  const JSONEditorFormSchema = renderersMap[curType] || InputFormSchema;

  return <JSONEditorFormSchema {...newProps} />;
};

const ObservedField = observer(MappingRender);

/**
 * 按稳定的 nodeKey 渲染带 MobX 观察的字段。每个字段独立订阅渲染时读取的数据。
 */
export default function renderField(props: BaseRendererProps) {
  return <ObservedField key={props.nodeKey} {...props} />;
}
