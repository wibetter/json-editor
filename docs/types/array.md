# 数组 `array`

## 何时使用

允许用户新增、复制、排序和移除同结构的图表系列。字段值为有序数组。

## 代码演示

### 管理可排序的系列

展开第一行，把名称改成「实收」，复制这一行，再拖动行首手柄调整顺序。对照 `series` 中各对象的位置。

<ManualDemo name="array" title="管理可排序的系列" height="650">

![数组示例，管理可排序的系列](/images/configuration-types/array.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/array.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `items` | Schema | 描述每个数组项的控件或对象结构 |
| `minimum-child` | number | 删除后至少保留的行数 |
| `maximum-child` | number | 数组允许添加的最大行数 |
| `showCodeViewBtn` | boolean | 显示面板的源码切换按钮，默认开启 |
| `enablePagination` | boolean | 开启分页，默认开启 |
| `pageSize` | number | 启用分页后的每页数量，默认 5 |
| `summaryFields` | 数组或 false | 控制每行摘要 |
| `summaryField` | 字符串或 false | 控制折叠后的整组摘要 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

示例启动时把下方对象作为 `jsonData` 回显。修改后，在 `onChange` 返回的完整对象中查看 `series`。

```json
{
  "series": [
    {
      "name": "成交额",
      "lineWidth": 2
    },
    {
      "name": "目标值",
      "lineWidth": 3
    }
  ]
}
```

`items` 定义新增行的结构。`summaryFields` 控制行摘要，`summaryField` 决定整组收起后从各行提取什么。跨页调整时，聚焦行标题并按 Alt + ↑ 或 Alt + ↓。只读时仍可展开查看。
