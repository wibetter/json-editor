# 日期或时间范围 `date-range`

## 何时使用

编辑一对起止端点，适合查询区间和营业时间。字段值为含两个端点的对象。

## 代码演示

### 编辑每日查询时段

选择 09:00 到 17:00。检查 `hours.opensAt` 与 `hours.closesAt`。清空时两个值都变为 `""`。

<ManualDemo name="date-range" title="编辑每日查询时段" height="500">

![日期或时间范围示例，编辑每日查询时段](/images/configuration-types/date-range.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/date-range.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `timeType` | string | date、date-time 或 time，默认 date |
| `startKey` | string | 起始字段名，默认 `rangeStart` |
| `endKey` | string | 结束字段名，默认 `rangeEnd`。两个键都须非空且不同 |
| `bindToParent` | boolean | 开启后写入直接父对象 |
| `default` | 对象 | 键名与自定义端点一致 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

将结束时刻改为 `17:00` 后，`onChange` 返回以下完整对象。

```json
{
  "hours": {
    "opensAt": "09:00",
    "closesAt": "17:00"
  }
}
```

`date` 使用 `YYYY-MM-DD`，`date-time` 使用 `YYYY-MM-DD HH:mm`，`time` 使用 `HH:mm`。若启用 `bindToParent`，直接父级须为对象，示例路径变成根级 `opensAt` 和 `closesAt`。
