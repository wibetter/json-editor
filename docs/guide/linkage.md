# 通过公式表达式实现属性配置联动

先决定公式要控制什么。显隐和控件切换由设计者在 Schema 里设置。汇总金额这类业务公式可以开放给使用者填写。

| 想实现的效果 | 配置在哪 | 试一下 |
| --- | --- | --- |
| 关闭开关时隐藏单位 | [`unit.onShow`](#用-onshow-控制属性显隐) | 填 `showUnit`，切换开关后观察输入框 |
| 在单行和多行之间切换 | [`caption.typeOn`](#用-typeon-切换控件) | 填 `detailed ? 'textarea' : 'input'`，两种控件都读写 `caption` |
| 让搭建者决定怎么汇总金额 | [`input-formula`](#将业务公式作为配置保存) | 输入 `SUM(web, store)`，试算后保存公式 |

可以在[指标卡示例](./quick-start.md)里修改字段，也可以用[配置类型参考](../types/index.md)中的 `ConfigPanel` 运行下面的完整 Schema。

## 用 onShow 控制属性显隐

1. 在「组件设计器」中展开「内容」，点击**单位文本**旁的齿轮。规则写在要隐藏的字段上。
2. 打开「显隐表达式」。指标卡示例已经填好 `showUnit`，可以直接试算。自己新建字段时，点击变量「显示单位」即可插入这个 key。列表展示标题，表达式使用字段 key。`self` 标记当前字段，点它会插入 `unit`。
3. 点击「展开试算」，输入 `{"showUnit":false}` 并运行，确认结果为 `false`。把值改成 `true` 再运行，确认结果也随之改变。
4. 确认表达式并关闭设置。在属性面板把单位改成「万元」，移开焦点，再关闭、打开「显示单位」。输入框恢复时仍应显示「万元」。

如果直接编辑 Schema，把下面的定义放在 `properties.content.properties.unit`，与 `showUnit` 同级。

```json
{
  "type": "input",
  "title": "单位文本",
  "default": "元",
  "onShow": "showUnit"
}
```

**隐藏后画布上还有单位？** `onShow` 控制属性面板的可见性，隐藏字段会保留 `content.unit`。组件渲染时也要判断开关，例如 `{content.showUnit && content.unit}`。

## 用 typeOn 切换控件

先在「指标说明」里输入一行文字并移开焦点，再打开「使用多行编辑」。下面的示例让两个控件共用 `content.caption`。要合并进现有指标卡，把这三个字段放到「内容」的 `properties` 下，再同步更新同层的 `propertyOrder`。如果已经添加了 `caption`，用示例里的定义替换它，排序中只保留一个 `"caption"`。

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

**控件没有切换时**，检查 `typeOn` 的返回值。`'textarea'` 和 `'input'` 是已注册的类型名，省略引号会被当作变量。切换后沿用原有字段参数和值，建议选用能读取同一种数据的控件。`onShow` 留空时始终显示，设为 `false` 时始终隐藏。

## 数组行中的作用域

让每行的「图例名称」同时受总开关和本行开关控制。在 `properties.series.items.properties.label` 上写 `"onShow": "showLegend && enabled"`，再把这份 Schema 传给 `schemaData`。示例刻意让根对象和行里都有 `enabled`，方便观察取值顺序。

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

将下面的数据作为 `jsonData` 传入。如果用 `ConfigPanel`，可以保存成 `data.json`，用 `import initialData from './data.json'` 引入，并把初始状态改成 `useState(initialData)`。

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

| 操作 | 应看到的结果 | 原因 |
| --- | --- | --- |
| 载入上面的两行数据 | 第一行显示「成交额」，第二行隐藏图例名称 | 同名时优先读直接父对象，也就是本行的 `enabled` |
| 打开「全局启用」 | 第二行仍隐藏 | 本行的 `false` 也是有效值 |
| 打开第二行的「启用当前系列」 | 第二行显示「目标值」 | 行开关相互独立 |
| 关闭根级「显示图例」 | 两行都隐藏图例名称 | 两行共用根级 `showLegend` |

设计器按同层字段顺序列出变量。根级变量可手动输入。单独试算第一行时，输入 `{"showLegend":true,"enabled":true}` 即可。

## 将业务公式作为配置保存

要让搭建者自己决定两个渠道的金额如何合计，用 `input-formula`。这个例子可以同时验证两个结果，试算显示数字 `85`，属性数据保存公式字符串 `"SUM(web, store)"`。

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

1. 点击 ƒ 打开「汇总公式」。同层字段按顺序列在变量区，点击「线上成交额」「门店成交额」会分别插入 `web` 和 `store`。
2. 保留默认公式，点击「展开试算」再点「运行」。`80 + 5` 的结果为 `85`。
3. 在试算区把 `store` 改为 `20` 再运行，结果变为 `100`。收起再展开会重新读取表单，门店成交额仍是 `5`。
4. 点击「确认」校验语法。查看 `jsonData.totalFormula`，应为 `"SUM(web, store)"`。

组件展示时，用保存的公式和当前数据调用 `evalExpression`。金额变化后再调用一次，就能得到新的合计。

```js
import { evalExpression } from '@wibetter/json-editor'

function getTotal(props) {
  return evalExpression(props.totalFormula, props)
}

const props = { web: 80, store: 5, totalFormula: 'SUM(web, store)' }
getTotal(props)                   // 85
getTotal({ ...props, store: 20 })   // 100
```

表达式支持比较、算术、逻辑、三元选择和内置函数。试算结果为空时，先核对变量路径与试算数据。无效表达式或缺失变量会让 `evalExpression` 返回空字符串，用于显隐时字段会隐藏。直接调用 `evalExpression` 并传入空公式则返回 `false`。

## 自定义公式变量目录

只用表单里的值时，可以省略变量目录。`input-formula` 会按同层 `propertyOrder` 列出自身以外的字段，优先显示标题，缺少标题时显示 key。数组中每行共用 `items` 定义，试算使用当前行的数据。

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

给 JSONEditor 传入 `options={options}` 后，展开「接口数据」，点击「线上成交额」会插入 `sales.web`。分组省略 `value`，叶子节点填写完整路径，`tag` 只用来提示类型。

**变量能选到，试算却没有结果？** 目录只提供名称和路径。试算 `SUM(sales.web, sales.store)` 时，把 `{"sales":{"web":80,"store":5}}` 放进试算区，结果应为 `85`。正式计算时也要传入相同结构的数据。

多个地方都配置了变量时，按以下顺序取第一个可用目录。

1. 该字段的非空 `variables` 数组，适合单个公式专用的变量。
2. 实例的 `options.formulaVariables`，适合多个公式共用。显式传 `[]` 会显示空目录。
3. 自动生成的同层字段列表。
