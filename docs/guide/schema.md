# 在设计器中开放组件属性

指标卡的 React 实现已经支持 `content.caption`。要让页面搭建者能配置这段说明，只需在组件 Schema 的「内容」分组下新增一个字段。这个例子演示如何把组件已有的能力开放到属性面板。[指标卡源码](./quick-start.md)

如果要单独接入组件设计器，或查看变更回调、源码编辑和注册方法，可阅读 [SchemaEditor 开发者指南](./schema-editor.md)。

## 在组件设计器中添加说明

1. 在「组件设计器」展开「内容」对象，点该对象的加号新增子字段。在叶子字段的行上点加号会新增同级字段。
2. 将 key 改为 `caption`，配置类型选 `textarea`，标题设为「指标说明」。在高级设置中将默认值设为「数据每日更新」，点「保存并关闭」。
3. 设计器通过 `onChange(nextSchema)` 返回新定义。快速开始的 `updateSchema` 会补齐实例字段，属性面板显示多行输入框，画布显示默认说明。
4. 在属性面板将说明改为「每小时更新」，移开焦点。实例的 `node.props.content.caption` 更新，画布中的 `<small>` 随之变化。点「保存设计」即可保存这次定义和实例修改。

下面是可单独渲染的完整 Schema。集成到指标卡时，将 `caption` 合并进现有「内容」分组的 `properties`，再将该键加入同组的 `propertyOrder`。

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

新增字段会让面板生成输入控件；画布显示什么由组件实现决定。上述例子中，`MetricCard` 已经读取 `caption`。若新增的是组件还未消费的属性，需要同步扩展它的渲染逻辑。

## Schema 字段契约

| 字段 | 对属性面板与组件数据的影响 |
| --- | --- |
| `type` | 指定配置类型，例如编辑字符串可用 `input`，字号或尺寸可用 `quantity`。每种控件的写入格式见[完整配置类型参考](../types/index.md)。 |
| `properties`、`propertyOrder` | 对象的子字段按 key 存在 `properties` 中，面板按 `propertyOrder` 排列。同级 key 唯一，排序数组应与字段对应。 |
| `items` | 定义一个数组项的结构，例如一列的字段名、标题和宽度。所有列复用模板，每一项独立保存值。 |
| `title`、`description`、`showKey` | 控制面板标签、提示及是否显示字段 key。业务代码通过 key 取值。 |
| `default`、`placeholder` | 前者参与初始化实例数据，后者在空输入框中提供提示。默认值应符合字段的输出格式。 |
| `readOnly`、`isRequired` | 支持这些属性的控件可禁用编辑、提示必填。平台提交时可继续执行自己的业务校验。 |
| `onShow`、`typeOn` | 读取当前数据控制字段显隐、动态选择渲染器。[字段联动与公式](./linkage.md) |

## 层级、排序与源码

`object` 适合将组件属性组织为「内容」「外观」等组。设计树支持复制字段、拖拽和对象子项排序。设计 `array` 时编辑一份 `items`，页面搭建者在属性面板中增删实际条目。

字段的内部数据路径以连字符连接，例如 `series-0-label` 对应 `props.series[0].label`。业务字段建议用 `maxValue` 一类的 key，避免把路径分隔符当成字段名的一部分。需要直接维护定义时，给 JSONSchemaEditor 设置 `jsonView` 和 `jsonViewReadOnly={false}`，可在源码视图编辑同一份 Schema。
