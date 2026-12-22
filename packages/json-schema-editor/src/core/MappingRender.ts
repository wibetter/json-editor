/*
 * 按字段类型分派 Schema 树节点。没有专用渲染器时，按是否包含子属性选择对象或通用节点。
 */

import GeneralSchema from '$schemaRenderer/GeneralSchema/index';
import ObjectSchema from '$schemaRenderer/ObjectSchema/index';
import { BaseRendererProps } from '$types/index';
import { schemaRegistry } from '$core/index';

/** 优先调用已注册的渲染函数，缺少专用实现时保留带子属性节点的展开能力。 */
const MappingRender = (props: BaseRendererProps) => {
  const { targetJsonSchema } = props;
  const curType = targetJsonSchema.type;

  const descriptor = schemaRegistry.get(curType);
  if (descriptor && descriptor.renderer) {
    return descriptor.renderer(props);
  }

  // console.warn(`[JSONSchemaEditor] 未找到 ${curType} 类型的渲染器:`, targetJsonSchema);
  if (
    targetJsonSchema.properties &&
    Object.keys(targetJsonSchema.properties).length > 0
  ) {
    // 识别为 对象类型
    return ObjectSchema(props);
  }

  return GeneralSchema(props);
};

export default MappingRender;
