# 级联选择 `cascader`

## 何时使用

逐级选择分类、区域或数据域，保存完整路径以区分同名节点。字段值为路径数组或路径数组的数组。

## 代码演示

### 按数据域查找指标

展开「流量域」并选择「访客数」。`metric` 依次记录两级标识 `["traffic","visits"]`。

<ManualDemo name="cascader" title="按数据域查找指标" height="420">

![级联选择示例，按数据域查找指标](/images/configuration-types/cascader.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/cascader.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `options` | 树形数组 | 每项配置 label、value 和下一级 children |
| `multiple` | boolean | 多选时每条路径独立成数组 |
| `showSearch` | boolean | 允许搜索，默认开启 |
| `allowClear` | boolean | 允许清空，默认开启 |
| `default` | 数组 | 路径层级须与 options 一致 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

选择流量域下的访客数后，`onChange` 返回以下完整对象。

```json
{
  "metric": [
    "traffic",
    "visits"
  ]
}
```

回显需要完整的父子路径。开启多选后，每条路径独立保存，例如 `[["sales","orders"],["traffic","visits"]]`。
