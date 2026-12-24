# 开关 `boolean`

## 何时使用

控制某项能力是否开启，例如显示图例、显示单位。字段值为布尔值。

## 代码演示

### 切换单位显示状态

点击开关，将 `showUnit` 从 `true` 改为 `false`。查看表单下方的值，再次点击即可恢复。

<ManualDemo name="boolean" title="切换单位显示状态" height="420">

![开关示例，切换单位显示状态](/images/configuration-types/boolean.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/boolean.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `default` | boolean | 缺省为 false，不能用字符串代替 |
| `readOnly` | boolean | 锁定开关 |
| `onShow` | string | 写在受此开关控制的目标字段上 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

关闭开关后，`onChange` 返回以下完整对象。

```json
{
  "showUnit": false
}
```

若后端传来字符串 `"false"`，应先转换成布尔值。给另一个字段设置 `"onShow":"showUnit"` 可以控制它的显隐，见[联动示例](../guide/linkage.md)。
