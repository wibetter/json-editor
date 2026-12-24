# 按钮组单选 `button-group-select`

## 何时使用

切换互斥的视图或布局模式，希望当前状态醒目可见。字段值为一个选项值。

## 代码演示

### 切换排版密度

依次点「宽松」和「紧凑」。`layoutMode` 始终只保存当前选项的 `value`，最后为 `"compact"`。

<ManualDemo name="button-group-select" title="切换排版密度" height="420">

![按钮组单选示例，切换排版密度](/images/configuration-types/button-group-select.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/button-group-select.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `options` | 数组 | 按钮文字用 label，保存值用 value |
| `vertical` | boolean | 改为纵向排列，默认横向 |
| `defaultActiveFirstOption` | boolean | 无值时选择首项，默认关闭 |
| `default` | 选项值 | 指定初始按钮 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

选择「紧凑」后，`onChange` 返回以下完整对象。

```json
{
  "layoutMode": "compact"
}
```

窄面板可以设置 `vertical: true`，将按钮改为纵向排列。希望用户同时开启多个选项时，使用[复选框](./checkboxes.md)。
