# 通过公式表达式实现属性配置联动

低代码属性面板常常要根据当前配置改变可编辑项。指标卡只在开启「显示单位」时需要配置单位文本，图表系列则可能根据自己的数据来源选择不同控件。联动规则随组件 Schema 保存，实例只保存字段值。

## 用 onShow 控制属性显隐

在指标卡设计器中打开「单位文本」的「高级设置 → 显隐表达式」，输入 `showUnit`。变量列表中的标题便于查找，表达式实际引用字段 key。标为 `self` 的是正在编辑的字段，插入时仍使用它自己的 key。

这个设置等价于给单位字段增加 `"onShow": "showUnit"`。在「展开试算」中输入 `{"showUnit":false}`，结果应为 `false`。关闭开关会隐藏输入框，之前填写的单位仍保存在 `content.unit`。画布需要像示例中的 `MetricCard` 一样按 `content.showUnit` 决定是否渲染单位。

## 用 typeOn 切换控件

希望「指标说明」支持简短和详细两种编辑方式时，可以单独运行下面的完整 Schema，也可以将「内容」分组下的三个子字段及其顺序合并到指标卡中。`typeOn` 可直接写入 Schema 源码。

```json
{
  "type": "object",
  "properties": {
    "content": {
      "type": "object",
      "title": "内容",
      "properties": {
        "showCaption": {"type": "boolean", "title": "展示指标说明", "default": true},
        "detailed": {"type": "boolean", "title": "使用多行编辑", "default": false},
        "caption": {
          "type": "input",
          "title": "指标说明",
          "default": "数据每日更新",
          "onShow": "showCaption",
          "typeOn": "detailed ? 'textarea' : 'input'"
        }
      },
      "propertyOrder": ["showCaption", "detailed", "caption"]
    }
  },
  "propertyOrder": ["content"]
}
```

| 当前数据 | 面板行为 |
| --- | --- |
| `showCaption: false` | 隐藏说明字段。要同步控制预览，可在组件渲染说明时也判断 `content.showCaption`。 |
| `showCaption: true, detailed: false` | 用单行输入框编辑 `content.caption`。 |
| `showCaption: true, detailed: true` | 用多行输入框编辑同一个字符串，已有文字继续回显。 |

`onShow` 留空时始终显示，设为 `false` 时始终隐藏。`typeOn` 应返回已注册的配置类型标识，字符串常量需要加引号。切换渲染器时，原 Schema 参数和数据路径继续生效，本例的两个控件都保存字符串。

## 数组行中的作用域

例如图表的每个系列都有图例名称。将联动规则放在 `properties.series.items.properties.label`。下面的 Schema 可直接传给 `schemaData`。

```json
{
  "type": "object",
  "properties": {
    "showLegend": {"type": "boolean", "title": "显示图例", "default": true},
    "enabled": {"type": "boolean", "title": "全局启用", "default": false},
    "series": {
      "type": "array",
      "title": "图表系列",
      "items": {
        "type": "object",
        "title": "系列",
        "properties": {
          "enabled": {"type": "boolean", "title": "启用当前系列", "default": true},
          "label": {"type": "input", "title": "图例名称", "onShow": "showLegend && enabled"}
        },
        "propertyOrder": ["enabled", "label"]
      }
    }
  },
  "propertyOrder": ["showLegend", "enabled", "series"]
}
```

以下是传给 `jsonData` 的实例数据。

```json
{
  "showLegend": true,
  "enabled": false,
  "series": [
    { "enabled": true, "label": "成交额" },
    { "enabled": false, "label": "目标值" }
  ]
}
```

表达式能读根对象和当前字段的直接父对象，同名字段以直接父对象为准。第一行取自己的 `enabled: true`，显示标签输入框；第二行隐藏。根级 `showLegend` 关闭后两行都隐藏。设计器的变量列表按同层字段顺序展示，根级变量也可以手动输入。试算第一行时可用 `{"showLegend":true,"enabled":true}`。

## 将业务公式作为配置保存

指标卡要展示两个渠道的合计时，可增加一个 `input-formula` 字段，让页面搭建者配置取数后的计算方式。

```json
{
  "type": "object",
  "properties": {
    "web": {"type": "number", "title": "线上成交额", "default": 80},
    "store": {"type": "number", "title": "门店成交额", "default": 5},
    "totalFormula": {
      "type": "input-formula",
      "title": "汇总公式",
      "default": "SUM(web, store)"
    }
  },
  "propertyOrder": ["web", "store", "totalFormula"]
}
```

点击 ƒ，变量列表会按同层字段的顺序显示「线上成交额」和「门店成交额」。选择变量会插入实际字段名。用 `{"web":80,"store":5}` 试算得到 `85`，确认后保存公式字符串 `"SUM(web, store)"`。业务应用取得数据后，显式计算供组件展示的数值。

```js
import { evalExpression } from '@wibetter/json-editor'

const formula = 'SUM(web, store)' // 实际使用时从节点 props 读取
const value = evalExpression(formula, { web: 80, store: 5 })
// value === 85
```

支持比较、算术、逻辑、三元选择以及内置函数。空公式调用 `evalExpression` 返回 `false`；公式无效或引用缺失字段时返回空字符串，用于显隐时会隐藏字段。
