# 单选框 `radio`

## 何时使用

从少量明确可见的选项中选一个，方便并排比较。字段值为一个选项值。

## 代码演示

### 设置图例方向

点「纵向」，`legendDirection` 变成 `"vertical"`。切换回「横向」后，值恢复为 `"horizontal"`。

<ManualDemo name="radio" title="设置图例方向" height="420">

![单选框示例，设置图例方向](/images/configuration-types/radio.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/radio.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `options` | 数组 | 每项包含 label 和 value |
| `default` | 选项值 | 匹配 value 的值和类型 |
| `readOnly` | boolean | 只允许查看 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

选择「纵向」后，`onChange` 返回以下完整对象。

```json
{
  "legendDirection": "vertical"
}
```

改显示名称只需要更换 `label`。变更 `value` 时要同步检查旧数据和默认值。需要一组更紧凑的切换按钮时用[按钮组单选](./button-group-select.md)。
