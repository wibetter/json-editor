/*
 * 根据 timeType 编辑日期、日期时间或时间范围，按对应格式严格解析两个端点。
 * 选择或清空时一次更新 startKey 和 endKey 指向的属性，保留同一对象的其他数据。
 */

import * as React from 'react';
import { DatePicker, TimePicker } from 'antd';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat.js';
import { registerRenderer } from '$core/factory';
import { BaseRendererProps } from '$types/index';
import { Field, useField } from '$components/Field';

// 严格按指定格式解析端点。无效日期应在选择器中显示为空，例如日期 02-30 不能自动顺延到三月。
dayjs.extend(customParseFormat);
const formats = {
  date: 'YYYY-MM-DD',
  'date-time': 'YYYY-MM-DD HH:mm',
  time: 'HH:mm',
};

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
  const mode =
    timeType === 'time' || timeType === 'date-time' ? timeType : 'date';
  const format = formats[mode as keyof typeof formats];
  /** 将一个已保存的端点转换为选择器使用的 Dayjs 值。一端缺失或格式不符时仍可回显另一端。 */
  function endpoint(key: string) {
    const date = dayjs(value?.[key], format, true);
    return date.isValid() ? date : null;
  }
  const range: [dayjs.Dayjs | null, dayjs.Dayjs | null] = [
    endpoint(startKey),
    endpoint(endKey),
  ];
  // 拒绝写入空键或相同的端点键。选择和清空均以一次对象更新提交，保留日历中的其他属性。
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
