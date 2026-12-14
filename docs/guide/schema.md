# 在设计器中开放组件属性

给[快速开始中的指标卡](./quick-start.md)加一行「数据每日更新」。`MetricCard` 已经用 `<small>` 渲染 `content.caption`。现在只需要让属性面板提供一个名为 `caption` 的多行输入框。

先确认应用里有「组件设计器」「选中节点的属性」和「画布预览」三个区域。还没有设计器时，按 [SchemaEditor 开发者指南](./schema-editor.md#接入设计器)接入。

## 在组件设计器中添加说明

1. **选对位置。** 在「组件设计器」里展开「内容」，点「内容」这一行的加号。新字段应与「指标标题」同级。若点的是普通字段行的加号，会在该字段旁边插入同级字段。
2. **设置字段。** 左侧输入 `caption`，移开焦点，类型选择「多行文本」`textarea`，标题填「指标说明」。在齿轮里把「默认值」填为「数据每日更新」，点「保存并关闭」。
3. **检查表单。** 在「选中节点的属性」打开「内容」，找到「指标说明」。新建实例会使用默认值。如果当前实例已经保存了空字符串，在框内手动填入说明即可。
4. **检查画布。** 把说明改成「每小时更新」并移开焦点。卡片底部显示新文字，`node.props.content.caption` 变为 `"每小时更新"`。点「保存设计」并刷新确认结果。

**直接写 Schema 时**，下面的例子可以单独运行。要合并到已有指标卡，只把 `caption` 加进 `properties.content.properties`，并把 `"caption"` 追加到 `properties.content.propertyOrder`。保留原有的标题、数值和单位。

```json
{
  "type": "object",
  "properties": {
    "content": {
      "type": "object",
      "title": "内容",
      "properties": {
        "caption": {"type": "textarea", "title": "指标说明", "default": "数据每日更新", "placeholder": "填写指标口径或更新时间"}
      },
      "propertyOrder": ["caption"]
    }
  },
  "propertyOrder": ["content"]
}
```

**面板出现了，卡片没有变化？** 先查看 JSONEditor 返回的 `nextProps.content.caption`。路径正确时，检查业务组件有没有读取并渲染它。若字段出现在 `nextProps.caption`，说明它被加到了根级。

## Schema 字段契约

| 想控制什么 | 使用的字段 | 填写建议 |
| --- | --- | --- |
| 用哪个控件 | `type` | 说明文字选 `textarea`。先对照[配置类型参考](../types/index.md)核对控件写入的值能否被组件直接使用。 |
| 子字段和排列顺序 | `properties`、`propertyOrder` | 每个同级 key 唯一，每个要显示的字段在顺序数组里出现一次。 |
| 每一行的结构 | `items` | 在 `array` 上定义一份模板，所有行复用它，各自保存值。 |
| 面板上的文案 | `title`、`description`、`showKey` | 用标题和提示向使用者解释字段，调试时打开 `showKey` 核对数据路径。 |
| 初始内容和空白提示 | `default`、`placeholder` | 默认值参与初始化，输入提示只在空框中显示。已有值通常优先，包括 `false`、`0` 和空字符串。 |
| 编辑限制 | `readOnly`、`isRequired` | 在支持的控件中开启只读或必填。保存前由应用检查业务规则。 |
| 显示条件和编辑方式 | `onShow`、`typeOn` | 用[联动表达式](./linkage.md)读取数据，决定是否显示字段及使用哪个控件。 |

## 层级、排序与源码

用 `object` 把一组相关字段放在同一层。比如「内容」里有标题、数值和说明。拖动「说明」改变顺序时，只需要修改该组的 `propertyOrder`。如果把它移入另一组，组件取值路径也会改变。

用 `array` 表示数量可变的条目。设计器里只需定义一次 `items`，页面搭建者在属性面板里增删实际条目。见[图表系列示例](../types/structure.md#数组-array)。

内部路径用连字符分隔层级。`series-0-label` 对应 `props.series[0].label`，字段名建议用 `maxValue` 这样的写法。需要批量核对字段和顺序时，按[源码编辑步骤](./schema-editor.md#查看与编辑源码)切换到可编辑的 JSON 视图。
