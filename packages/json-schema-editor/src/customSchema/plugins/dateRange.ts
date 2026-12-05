import { registerSchema } from '$core/registry';
import { buildPropsSchema, EDITABLE_PROPS } from '$core/schema';

registerSchema({
  type: 'date-range',
  label: '日期范围',
  isContainer: false,
  defaultSchema: {
    type: 'date-range',
    title: '日期范围',
    timeType: 'date',
    startKey: 'rangeStart',
    endKey: 'rangeEnd',
  },
  propsSchema: buildPropsSchema({
    readOnly: EDITABLE_PROPS.readOnly,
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
