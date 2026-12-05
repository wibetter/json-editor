import * as React from 'react';
import { DatePicker, TimePicker } from 'antd';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat.js';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import { Field, useField } from './Field';

dayjs.extend(customParseFormat);
const formats = {
  date: 'YYYY-MM-DD',
  'date-time': 'YYYY-MM-DD HH:mm',
  time: 'HH:mm',
};

function DateRange(props: BaseRendererProps) {
  const { value, update } = useField(props);
  const {
    timeType,
    startKey = 'rangeStart',
    endKey = 'rangeEnd',
    readOnly,
  } = props.targetJsonSchema;
  const mode =
    timeType === 'time' || timeType === 'date-time' ? timeType : 'date';
  const format = formats[mode as keyof typeof formats];
  function endpoint(key: string) {
    const date = dayjs(value?.[key], format, true);
    return date.isValid() ? date : null;
  }
  const range: [dayjs.Dayjs | null, dayjs.Dayjs | null] = [
    endpoint(startKey),
    endpoint(endKey),
  ];
  // 两端点和同级的日历设置作为一个对象提交，只触发一次变更。
  const picker = {
    value: range,
    format,
    disabled: Boolean(readOnly || !startKey || !endKey || startKey === endKey),
    onChange: (_: unknown, [start, end]: [string, string]) =>
      update((current) => ({ ...current, [startKey]: start, [endKey]: end })),
  };
  return (
    <Field {...props}>
      {mode === 'time' ? (
        <TimePicker.RangePicker {...picker} />
      ) : (
        <DatePicker.RangePicker
          {...picker}
          showTime={mode === 'date-time' && { format: 'HH:mm' }}
        />
      )}
    </Field>
  );
}
registerRenderer({ type: 'date-range', component: DateRange });
