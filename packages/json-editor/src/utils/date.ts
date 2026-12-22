/*
 * 统一日期和时间控件的显示格式与严格解析规则，并为公式提供支持 ISO 周日期和时区偏移的日期解析。
 */

import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat.js';
import isoWeek from 'dayjs/plugin/isoWeek.js';
import utc from 'dayjs/plugin/utc.js';

dayjs.extend(customParseFormat);
dayjs.extend(isoWeek);
dayjs.extend(utc);

export const dateFormats = {
  date: 'YYYY-MM-DD',
  'date-time': 'YYYY-MM-DD HH:mm',
  time: 'HH:mm',
};

/** 单值控件兼容历史带秒值。范围端点仍按声明的格式严格解析，非法日期保持空白。 */
export function pickerDate(
  value: unknown,
  format: string,
  allowSeconds = false,
) {
  if (typeof value !== 'string' || !value) return null;
  const inputFormat =
    allowSeconds &&
    format.endsWith('HH:mm') &&
    value.length === format.length + 3
      ? format + ':ss'
      : format;
  const date = dayjs(value, inputFormat, true);
  return date.isValid() ? date : null;
}

/** 保留公式支持的 ISO 日历日期、年内序号和周日期。先在 UTC 下校验，避免本地夏令时改变日期。 */
function isoDay(text: string, hasTime: boolean) {
  const match = /^([+-]\d{6}|\d{4})(.*)$/.exec(text);
  if (!match) return null;
  const year = Number(match[1]);
  const suffix = match[2];
  const first = dayjs.utc().startOf('year').year(year);
  if (!suffix && !hasTime && match[1].length === 4) return first;
  const calendar = /^(-?)(\d{2})(?:\1(\d{2}))?$/.exec(suffix);
  if (calendar) {
    if (!calendar[3] && hasTime) return null;
    const month = Number(calendar[2]) - 1;
    const day = Number(calendar[3] ?? 1);
    const date = first.month(month).date(day);
    return date.month() === month && date.date() === day ? date : null;
  }
  const ordinal = /^-?(\d{3})$/.exec(suffix);
  if (ordinal) {
    const date = first.add(Number(ordinal[1]) - 1, 'day');
    return date.year() === year ? date : null;
  }
  const week = /^(-?)W(\d{2})(?:\1([1-7]))?$/.exec(suffix);
  if (!week || (!week[3] && hasTime)) return null;
  // 1 月 4 日总在 ISO 第一周，第一周的周一可能落在上一年。
  const date = first
    .date(4)
    .isoWeek(Number(week[2]))
    .isoWeekday(Number(week[3] ?? 1));
  return date.isoWeekYear() === year ? date : null;
}

/** 带偏移量的时间先还原成绝对时刻，再按宿主时区读取年月日。无时区时保留本地日历日。 */
export function formulaDate(value: unknown) {
  if (typeof value !== 'string') return null;
  const parts = /^([^T ]+)(?:[T ](.+))?$/.exec(value);
  if (!parts) return null;
  const date = isoDay(parts[1], !!parts[2]);
  if (!date || !date.isValid() || !parts[2]) return date;
  const time =
    /^(\d{2})(?:(:?)(\d{2})(?:\2(\d{2})(?:[.,](\d+))?)?)?(Z|([+-])(\d{2})(?::?(\d{2}))?)?$/.exec(
      parts[2],
    );
  if (!time) return null;
  const [
    ,
    hours,
    separator,
    minutes = '0',
    seconds = '0',
    fraction,
    zone,
    sign,
    offsetHours = '0',
    offsetMinutes = '0',
  ] = time;
  if (
    separator !== undefined &&
    (separator === ':') !== parts[1].slice(1).includes('-')
  )
    return null;
  const hour = Number(hours);
  const minute = Number(minutes);
  const second = Number(seconds);
  if (
    hour > 24 ||
    minute > 59 ||
    second > 59 ||
    (hour === 24 && (minute || second || Number(fraction)))
  )
    return null;
  const instant = date.hour(hour).minute(minute).second(second);
  if (!zone) return instant;
  const offset = Number(offsetHours) * 60 + Number(offsetMinutes);
  return instant.subtract(sign === '-' ? -offset : offset, 'minute').local();
}
