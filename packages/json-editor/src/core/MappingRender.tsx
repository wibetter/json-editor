import React from 'react';
import { observer } from 'mobx-react';
import { expressionScope } from './expressionScope';
import {
  evalExpression,
  getParentKeyRoute,
  isString,
} from '@wibetter/json-utils';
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

export default function renderField(props: BaseRendererProps) {
  return <ObservedField key={props.nodeKey} {...props} />;
}
