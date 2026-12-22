/*
 * 根据 timeType 编辑日期、日期时间或时间范围，按对应格式严格解析两个端点。
 * 选择或清空时一次更新 startKey 和 endKey 指向的属性，保留同一对象的其他数据。
 */

import * as React from 'react';
import { DatePicker, TimePicker } from 'antd';
import type { Dayjs } from 'dayjs';
import { dateFormats, pickerDate } from '$utils/date';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import { Field, useField } from '$components/Field';

/**
 * 日期和日期时间使用日历面板，时间范围使用时分面板。三个模式均保存格式化字符串，
 * timeType 缺省时沿用日期模式，使仅声明 type 的 Schema 也能编辑日历的起止字段。
 */
function DateRange(props: BaseRendererProps) {
  const { value, update } = useField(props);
  const {
    timeType,
    startKey = 'rangeStart',
    endKey = 'rangeEnd',
    readOnly,
  } = props.targetJsonSchema;
  const mode: keyof typeof dateFormats =
    timeType === 'time' || timeType === 'date-time' ? timeType : 'date';
  const format = dateFormats[mode];
  const range: [Dayjs | null, Dayjs | null] = [
    pickerDate(value?.[startKey], format),
    pickerDate(value?.[endKey], format),
  ];
  // 拒绝写入空键或相同的端点键。
  const picker = {
    value: range,
    format,
    disabled: Boolean(readOnly || !startKey || !endKey || startKey === endKey),
    /** 同时写入两个格式化端点，清空区间时也保留当前对象中的其他属性。 */
    onChange: (_: unknown, [start, end]: [string, string]) =>
      update((current) => ({ ...current, [startKey]: start, [endKey]: end })),
  };
  return (
    <Field {...props} fieldClassName="je-fluid-field">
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
