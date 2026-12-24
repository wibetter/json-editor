# 日期时间 `date-time`

## 何时使用

选择精确到分钟的快照、预约或发布时间。字段值为 YYYY-MM-DD HH:mm 字符串。

## 代码演示

### 预约生成报表快照

选择 2026 年 5 月 31 日，将时间调到 19 点 30 分并确认。查看 `snapshotTime` 中日期和时间之间的空格。

<ManualDemo name="date-time" title="预约生成报表快照" height="500">

![日期时间示例，预约生成报表快照](/images/configuration-types/date-time.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/date-time.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `default` | string | 例如 2026-05-31 18:30 |
| `placeholder` | string | 提示需要同时选择日期与时间 |
| `readOnly` | boolean | 禁止调整日期和时分 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

将快照时间调到 19 点 30 分后，`onChange` 返回以下完整对象。

```json
{
  "snapshotTime": "2026-05-31 19:30"
}
```

值精确到分钟，不含时区。若接口要求时间戳或带偏移量的字符串，由业务层按约定时区转换。
