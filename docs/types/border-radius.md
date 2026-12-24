# 圆角 `border-radius`

## 何时使用

给卡片设置相同圆角，或分别编辑四角。字段值为统一长度或四角对象。

## 代码演示

### 给卡片单独设置左上圆角

切换到独立四角，将左上改成 20px，观察 `radius` 从单个长度变成对象。切回统一模式后会沿用左上角的值。

<ManualDemo name="border-radius" title="给卡片单独设置左上圆角" height="420">

![圆角示例，给卡片单独设置左上圆角](/images/configuration-types/border-radius.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/border-radius.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `default` | 数字、字符串或对象 | 数字或带单位长度用于统一圆角，按角传对象用于独立编辑 |
| `readOnly` | boolean | 禁止修改模式和值 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

表单的初始值如下。修改后，在 `onChange` 返回的完整对象中查看 `radius`。

```json
{
  "radius": "12px"
}
```

按顺时针读取 `top-left-border-radius`、`top-right-border-radius`、`bottom-right-border-radius`、`bottom-left-border-radius`，可将四个长度拼成 CSS 圆角简写。
