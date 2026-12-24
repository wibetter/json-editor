# 时刻 `time`

## 何时使用

设置每天重复的开门、提醒或刷新时刻。字段值为 HH:mm:ss 字符串。

## 代码演示

### 设置每天的开放时刻

打开时间选择器，选择 09 点 45 分 00 秒并确认。`dailyOpen` 写入 `"09:45:00"`。

<ManualDemo name="time" title="设置每天的开放时刻" height="420">

![时刻示例，设置每天的开放时刻](/images/configuration-types/time.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/time.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `default` | string | 接受 HH:mm 或 HH:mm:ss |
| `placeholder` | string | 为空时的时间提示 |
| `readOnly` | boolean | 禁止更改 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

确认开放时间后，`onChange` 返回以下完整对象。

```json
{
  "dailyOpen": "09:45:00"
}
```

可用 `"09:30"` 初始化，控件会展示秒。需要开始和结束两个时刻时，改用[时间范围](./date-range.md)，其中的时间端点采用 `HH:mm`。
