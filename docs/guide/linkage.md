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

点击 ƒ，变量列表会按同层字段的顺序显示「线上成交额」和「门店成交额」。点击变量插入字段 key。点击「展开试算 → 运行」会用当前表单里的 `web` 和 `store` 计算，默认结果为 `85`。修改试算区的 JSON 只影响本次试算，收起再展开会重新读取表单。

点击「确认」会校验公式语法并保存字符串 `"SUM(web, store)"`。业务应用取得数据后，可显式计算供组件展示的数值。

```js
import { evalExpression } from '@wibetter/json-editor'

const formula = 'SUM(web, store)' // 实际使用时从节点 props 读取
const value = evalExpression(formula, { web: 80, store: 5 })
// value === 85
```

支持比较、算术、逻辑、三元选择以及内置函数。空公式调用 `evalExpression` 返回 `false`。公式无效或引用缺失字段时返回空字符串，用于显隐时会隐藏字段。

## 自定义公式变量目录

默认情况下，`input-formula` 按父对象的 `propertyOrder` 列出其他字段。没有标题时显示字段 key。数组项复用 `items` 的定义，试算时取当前行的值。只有需要额外的业务变量或自定义分组时才需要传目录。

例如，要让多个公式都能插入接口返回的成交额，可把下面的 `options` 传给 JSONEditor。

```js
const options = {
  formulaVariables: [
    {
      label: '接口数据',
      children: [
        { label: '线上成交额', value: 'sales.web', tag: '数字' },
        { label: '门店成交额', value: 'sales.store', tag: '数字' }
      ]
    }
  ]
}
```

没有 `value` 的节点用作分组。叶子节点的 `value` 填完整路径，`tag` 只用于提示。目录提供可插入的变量名，实际数据由宿主提供。例如试算 `SUM(sales.web, sales.store)` 时，在试算区输入 `{"sales":{"web":80,"store":5}}`。

字段的非空 `variables` 数组优先于实例的 `options.formulaVariables`，两者都未提供时自动列出同层字段。要让实例中的公式默认显示空目录，可显式传入 `options.formulaVariables: []`。
