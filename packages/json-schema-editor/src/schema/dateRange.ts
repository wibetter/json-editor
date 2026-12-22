/*
 * 注册日期范围字段，配置时间精度、起止键名和端点在父对象中的写入方式。
 */

import { TypeDataList } from '@wibetter/json-utils';
import { registerSchema } from '$core/registry';
import { buildPropsSchema, EDITABLE_PROPS } from '$core/schema';

/** 设计器以同一份标准模板新建日期范围节点。timeType 决定选择和保存格式，startKey、endKey 指明目标对象中的端点键。 */
registerSchema({
  type: 'date-range',
  label: '日期范围',
  isContainer: false,
  defaultSchema: TypeDataList['date-range'],
  propsSchema: buildPropsSchema({
    readOnly: EDITABLE_PROPS.readOnly,
    bindToParent: {
      type: 'boolean',
      title: '写入同层字段',
      description: '将此控件作为对象中的配置组，直接读写同层的报表字段',
    },
    timeType: {
      type: 'select',
      title: '时间类型',
      default: 'date',
      options: [
        { label: '日期', value: 'date' },
        { label: '日期时间', value: 'date-time' },
        { label: '时间', value: 'time' },
      ],
    },
    startKey: { type: 'input', title: '起始字段名', default: 'rangeStart' },
    endKey: { type: 'input', title: '结束字段名', default: 'rangeEnd' },
  }),
});
