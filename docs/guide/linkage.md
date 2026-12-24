# 属性配置联动 {#通过公式表达式实现属性配置联动}

一张订单面板有三个需求。单价和数量决定金额，满 200 元才显示优惠说明，打开开关后可写多行备注。先运行下面的示例，再分别看每条规则由谁执行。

<ManualDemo name="Linkage" title="订单金额、包邮提示与多行备注的联动" height="795">

![订单金额、包邮提示与多行备注的联动](/images/quick-start/linkage.png)

</ManualDemo>

| 试一试 | 预期变化 | 负责处理的地方 |
| --- | --- | --- |
| 数量从 3 减到 2 | 金额从 240 变为 160 | 应用在 `onChange` 中计算并回写 `total` |
| 数量重新加到 3 | 优惠说明恢复显示 | `note.onShow` 判断 `total >= 200` |
| 打开「多行备注」 | 订单备注变为文本域 | `memo.typeOn` 选择合适的控件 |

## 用表达式计算并回写金额

在[示例工程](/play/examples.zip)的 `main.jsx` 中把导入路径切换到 `./Linkage.jsx`。这个示例用同一函数处理初始化和后续修改，输入变化时只更新一次完整状态。

<<< ../examples/Linkage.jsx

- `rule` 保存表达式原文。`evalExpression(rule, { price, count })` 读取本次回调的最新数据，计算出来的 `total` 由应用写入，只读字段用于展示。
- 将公式改成 `price * count * 0.8`。数量为 3 时，金额变成 192，优惠说明隐藏。公式只读取单价和数量，可以避免金额依赖自身。
- `Number.isFinite` 允许金额为 0。计算失败时展示「请检查公式」，避免沿用上一次的金额。

## 公式语法 {#syntax}

`onShow`、`typeOn`、公式试算与 `evalExpression` 共用一套规则。Acorn 按 JavaScript 语法解析一条表达式，编辑器只计算下表列出的内容。直接填写表达式，无需写 `return` 或末尾分号。

| 用途 | 支持的写法 | 示例 |
| --- | --- | --- |
| 值与字段 | 数字、字符串、布尔值、`null`、`undefined`、数组、字段名、点号和下标 | `rows[0].price`、`order['unit-price']`、`SUM([1, 2, 3])` |
| 算术 | `+`、`-`、`*`、`/`、`%`、`**`，用括号控制顺序 | `(price + fee) * count`、`2 ** 3` 得到 8 |
| 比较 | `===`、`!==`、`==`、`!=`、`>`、`>=`、`<`、`<=` | `status === 'paid'` |
| 逻辑与分支 | `!`、`&&`、`\|\|`、`??`、`条件 ? 成立值 : 否则值` | `enabled && count > 0`、`discount ?? 1` |
| 内置函数 | 使用面板中的大写函数名，可以嵌套 | `IF(count > 0, ROUND(price * count, 2), 0)` |

函数按用途分组，名称区分大小写。

- **逻辑**用 `IF`、`IFS`、`AND`、`OR`、`XOR`。`IF` 和三元表达式只读取命中的分支。
- **数学**用 `SUM`、`MIN`、`MAX`、`ABS`、`ROUND`。前三个可传一个数组或多个数，`ROUND` 默认保留两位小数。
- **文本**用 `LEN`、`TRIM`、`UPPER`、`LOWER`、`CONCATENATE`。
- **日期**用 `YEAR`、`MONTH`、`DAY`，例如 `MONTH('2026-06-01')` 得到 6。带时区的时间会先转为本地时间。
- **数组**用 `COUNT(rows)` 获取元素个数。

例如在上方订单面板的「金额公式」中输入 `count >= 3 ? ROUND(price * count * 0.9, 2) : price * count`。单价 80 元时，买 3 件按九折计算得 216 元，买 2 件按原价计算得 160 元。

### 取值和错误处理

只能读取传入数据自身的字段，无法访问原型链、全局对象或调用数据中的方法。赋值、声明变量、创建函数、循环等写法会被拒绝。单条公式最多 4096 个字符，嵌套最多 64 层。

保存时检查整条公式的语法与函数名，试算时才读取变量。缺少字段会使本次求值失败。要使用 `??` 设置默认值，请在数据中明确提供该字段。

```js
import { evalExpression } from '@wibetter/json-editor'

evalExpression('discount ?? 1', { discount: null }) // 1
evalExpression('discount ?? 1', { discount: 0 })    // 0
evalExpression('discount ?? 1', {})                 // ''，缺少字段
evalExpression('enabled && price > 0', { enabled: false }) // false，跳过右侧
```

`evalExpression` 收到空字符串时返回 `false`，解析或求值失败时返回空字符串。需要定位错误时，在[公式控件](../types/input-formula.md)中展开试算。

## 用 onShow 控制属性显隐

在 [SchemaEditor](./schema-editor.md) 里，点要控制的字段旁的齿轮，编辑「显隐表达式」。用字段名引用数据。把下面的规则写在优惠说明上。

```json
{ "type": "input", "title": "优惠说明", "default": "满 200 包邮", "onShow": "total >= 200" }
```

展开试算，分别用 `{"total":160}` 和 `{"total":240}` 运行，检查返回值为 `false` 和 `true`。隐藏字段仍保留原值，画布或提交接口需要过滤时，由应用按相同条件处理。只受开关控制时，可直接填写 `"onShow":"showUnit"`。

## 用 typeOn 切换控件

```json
{ "type": "input", "title": "订单备注", "typeOn": "detailed ? 'textarea' : 'input'" }
```

表达式分支返回已注册的类型名，注意字符串引号。无论选择哪一种输入框，读写的都是 `memo`。切换控件时要确保两种控件都能处理原值。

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

将下面的数据作为 `jsonData` 传入。若使用[最小示例](../types/index.md#run)，可以把该对象传给 `Field` 的 `saved` 属性。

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

[公式控件](../types/input-formula.md)保存公式字符串。打开试算，修改试算数据，点击「运行」检查类型和值。通过变量的查看值按钮核对来源与路径，遇到语法错误时根据提示定位。试算数据与当前表单分开，确认时只保存公式。

例如用 `web + store` 汇总两个渠道。展示组件可以随数据变化重新求值。

```js
import { evalExpression } from '@wibetter/json-editor'

// 两个渠道变化时重新求值。公式原文仍可交给公式编辑器继续修改。
const rule = 'web + store'
const first = evalExpression(rule, { web: 8, store: 7 })    // 15
const second = evalExpression(rule, { web: 8, store: 20 })  // 28
```

## 自定义公式变量目录

只用表单里的值时，可以省略变量目录。`input-formula` 会按同层 `propertyOrder` 列出自身以外的字段，优先显示标题，缺少标题时显示 key。数组中每行共用 `items` 定义，试算使用当前行的数据。

例如，要让多个公式都能插入接口返回的成交额，可把下面的 `options` 传给 JSONEditor。

```js
// 设置可插入的路径，实际求值时另行提供 sales 数据。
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
