/*
 * 注册 Flex 对齐字段，复用工具包中的布局模板提供初始配置和默认值编辑。
 */

import { TypeDataList } from '@wibetter/json-utils';
import { registerSchema } from '$core/registry';
import { buildPropsSchema, EDITABLE_PROPS } from '$core/schema';

registerSchema({
  type: 'flex-style',
  label: '内部对齐',
  isContainer: false,
  defaultSchema: TypeDataList['flex-style'],
  propsSchema: buildPropsSchema({
    readOnly: EDITABLE_PROPS.readOnly,
    default: { ...TypeDataList['flex-style'], title: '默认内部对齐' },
  }),
});
