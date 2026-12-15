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
