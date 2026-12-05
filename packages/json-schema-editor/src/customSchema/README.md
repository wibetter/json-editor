# 自定义 Schema 示例

## datasource
静态数据源(旧版)

## dynamic-data
动态数据源(旧版)

## event
事件(旧版)

## date-range 日期范围

将 `calendar` 的 Schema 设为 `{ "type": "date-range" }`，一次选择或清空会同时更新该对象的 `rangeStart` 和 `rangeEnd`，并保留其余日历属性。可以通过 `startKey` 和 `endKey` 指定另外两个不同的字段名。

| timeType | 保存格式 |
| --- | --- |
| date（默认） | YYYY-MM-DD |
| date-time | YYYY-MM-DD HH:mm |
| time | HH:mm |
