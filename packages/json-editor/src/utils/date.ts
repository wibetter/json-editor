/*
 * 统一日期和时间控件的显示格式与严格解析规则。
 */

import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat.js';

dayjs.extend(customParseFormat);

export const dateFormats = {
  date: 'YYYY-MM-DD',
  'date-time': 'YYYY-MM-DD HH:mm',
  time: 'HH:mm',
};

/** 单值控件接受 json2schema 可识别的时间精度。范围端点只使用自身声明的格式。 */
export function pickerDate(value: unknown, format: string | string[]) {
  if (typeof value !== 'string' || !value) return null;
  const date = dayjs(value, format, true);
  return date.isValid() ? date : null;
}
