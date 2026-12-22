/*
 * 注册表格选择字段，配置列定义、候选行、默认选择以及多选、搜索和清空行为。
 */

import { TypeDataList } from '@wibetter/json-utils';
import { registerSchema } from '$core/registry';
import { buildPropsSchema, EDITABLE_PROPS } from '$core/schema';

registerSchema({
  type: 'input-table',
  label: '表格选择',
  isContainer: false,
  defaultSchema: TypeDataList['input-table'],
  propsSchema: buildPropsSchema({
    columns: {
      type: 'json',
      title: '展示列',
      description: '按顺序填写列定义，name 为行内字段名，label 为表头。',
      default: [],
    },
    options: {
      type: 'json',
      title: '候选行',
      description:
        '选择时保存整行。行标识依次取 key、value、label，各行标识须唯一。',
      default: [],
    },
    multiple: { type: 'boolean', title: '允许多选', default: false },
    default: { type: 'input-table', title: '默认选项' },
    showSearch: { type: 'boolean', title: '允许搜索', default: true },
    allowClear: { type: 'boolean', title: '允许清空', default: true },
    readOnly: EDITABLE_PROPS.readOnly,
  }),
});
