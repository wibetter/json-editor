# 日期 `date`

## 何时使用

只选择某个自然日，例如报表统计基准日。字段值为 YYYY-MM-DD 字符串。

## 代码演示

### 调整统计基准日

打开日历，选择 2026 年 6 月 2 日。`baselineDate` 变为 `"2026-06-02"`。

<ManualDemo name="date" title="调整统计基准日" height="420">

![日期示例，调整统计基准日](/images/configuration-types/date.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/date.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `default` | string | 例如 2026-05-31 |
| `placeholder` | string | 未选择时的提示 |
| `readOnly` | boolean | 禁止选择和清空 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

选中 6 月 2 日后，`onChange` 返回以下完整对象。

```json
{
  "baselineDate": "2026-06-02"
}
```

日期只表示日历上的某一天。需要指定当天的具体时分时使用[日期时间](./date-time.md)，需要两个端点时使用[日期或时间范围](./date-range.md)。
