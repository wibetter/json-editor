# 对象 `object`

## 何时使用

把固定的相关属性组织成一组，例如指标标题、数值和单位。字段值为按字段名组织的对象。

## 代码演示

### 将指标标题与单位分组

展开「指标内容」，修改标题并移开焦点。收起该组，核对摘要中标题与单位的先后顺序。

<ManualDemo name="object" title="将指标标题与单位分组" height="420">

![对象示例，将指标标题与单位分组](/images/configuration-types/object.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/object.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `properties` | 对象 | 子字段名到 Schema 的映射 |
| `propertyOrder` | string[] | 子字段展示顺序 |
| `wrapWithPanel` | boolean | 控制分组外框，默认开启 |
| `summaryFields` | 数组或 false | 收起时按指定字段生成摘要 |
| `showCodeViewBtn` | boolean | 显示面板的源码切换按钮，默认开启 |
| `enablePagination` | boolean | 开启分页，默认关闭 |
| `pageSize` | number | 启用分页后的每页数量，默认 5 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

表单的初始值如下。修改后，在 `onChange` 返回的完整对象中查看 `content`。

```json
{
  "content": {
    "title": "本月成交额",
    "unit": "元"
  }
}
```

`summaryFields` 省略时自动选取简短字段，设为 `false` 可关闭摘要。`wrapWithPanel: false` 只去掉外框，子字段仍保存在 `content` 下面。
