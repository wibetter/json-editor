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
| `wrapWithPanel` | boolean | 显示对象面板和折叠按钮，默认开启 |
| `grouped` | boolean | 折叠分组模式，默认关闭。开启后只显示字段标题，折叠箭头位于标题行最右侧，隐藏面板边框和内部标题 |
| `summaryFields` | 数组或 false | 收起时按指定字段生成摘要 |
| `showCodeViewBtn` | boolean | 显示面板的源码切换按钮，默认开启 |
| `enablePagination` | boolean | 开启分页，默认关闭 |
| `pageSize` | number | 启用分页后的每页数量，默认 5 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

在对象的高级设置中开启「折叠分组模式」，或在该对象的 Schema 中设置 `"grouped": true`。点击标题行即可展开或收起分组。设置了 `wrapWithPanel: false` 或由外层标签页、折叠栏、数组行提供标题时，对象自身不再添加折叠按钮。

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

`summaryFields` 省略时自动选取简短字段，设为 `false` 可关闭摘要。切换分组模式不改变数据结构，子字段仍保存在 `content` 下面。
