/*
 * 注册公式字段，使用公式编辑器配置默认表达式，并支持设置输入提示。
 */

import { TypeDataList } from '@wibetter/json-utils';
import { schemaRegistry } from '$core/registry';
import { buildPropsSchema, EDITABLE_PROPS } from '$core/schema';
import GeneralSchema from '$schemaRenderer/GeneralSchema/index';

/** 默认公式使用实际公式控件编辑和校验，变量由面板根据字段位置提供。 */
schemaRegistry.register({
  type: 'input-formula',
  label: '公式编辑器',
  isContainer: false,
  defaultSchema: TypeDataList['input-formula'],
  renderer: GeneralSchema,
  propsSchema: buildPropsSchema({
    readOnly: EDITABLE_PROPS.readOnly,
    isRequired: EDITABLE_PROPS.isRequired,
    default: { type: 'input-formula', title: '默认公式' },
    placeholder: { type: 'input', title: '输入提示' },
  }),
});
