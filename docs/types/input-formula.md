# 公式 `input-formula`

## 何时使用

让使用者编写业务计算规则，并在保存前用一份独立数据试算。字段值为公式源码字符串。

## 代码演示

### 合计线上和门店成交额

打开「汇总公式」，展开试算并点击「运行」。`web + store` 得到 `15`。点变量旁的查看值按钮，核对取值来源与当前数值。

<ManualDemo name="input-formula" title="合计线上和门店成交额" height="745">

![公式示例，合计线上和门店成交额](/images/configuration-types/input-formula.png)

</ManualDemo>

### 核对试算值

![试算结果为 15，变量 web 的当前值为 8](/images/configuration-types/formula-trial.png)

未提供变量目录时，变量来自同层字段，数组内使用当前行。字段的非空 `variables` 优先于实例的 `options.formulaVariables`。目录仅提供可插入的路径，试算与正式计算都需要对应的数据。

### 编辑和校验

可以把公式改成 `SUM(web, store) ** 2`。在默认数据下点击「运行」，应得到 `225`。函数名区分大小写，支持的运算符、函数和取值范围见[公式语法](../guide/linkage.md#syntax)。

点击「确认」时会校验整条公式。输入 `web + * store` 可以查看出错位置。若公式包含保存后才由应用提供的字段，例如 `web + store + offline`，仍可保存。试算时需要在上下文 JSON 中补上 `offline` 的值。

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/input-formula.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `variables` | 数组 | 本字段的变量目录，叶子项用 label、value 和可选 tag |
| `options.formula` | 对象 | 实例的函数目录、表达式编译、模板校验与试算数据 |
| `options.formulaVariables` | 数组 | 实例级共享变量目录 |
| `default` | string | 初始公式源码 |
| `isRequired` | boolean | 开启后禁止保存空公式 |
| `readOnly` | boolean | 禁止打开编辑弹窗 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

表单的初始值如下。修改后，在 `onChange` 返回的完整对象中查看 `web`、`store`、`totalFormula`。

```json
{
  "web": 8,
  "store": 7,
  "totalFormula": "web + store"
}
```

在试算数据中把 `store` 改为 20，结果变成 28，原表单仍是 7。删掉一个操作数可查看错误定位。恢复公式后确认，`totalFormula` 保存公式文本。要把结果写入金额字段，见[计算联动](../guide/linkage.md)。

## 在同一实例中扩展公式和动作模板

把 `formula` 放在 JSONEditor 的 `options` 内。下面的实例支持平均值、数组映射和模板过滤器。试算 `AVG(1, 2, 3)` 得到 `2`，试算 `ARRAYMAP(rows, x => x * 2)` 得到 `[2, 4, 6]`。

```js
const formula = {
  variables: [{ label: '明细', value: 'rows' }, { label: '标题', value: 'a' }],
  trialContext: { rows: [1, 2, 3], a: '周报' },
  functions: {
    AVG: {
      parameters: '数值, …',
      evaluate: (...values) => values.reduce((sum, value) => sum + value, 0) / values.length
    },
    ARRAYMAP: {
      parameters: '数组, 映射表达式',
      allowArrow: true,
      evaluate: (rows, map) => rows.map(map)
    }
  },
  filters: { raw: value => value }
}
const options = { formula }
```

- 公式字段、动作执行条件、阻断条件、阻止默认行为和分支条件接收裸表达式。过滤器仅用于参数模板，例如 `${a | raw}`。未声明的函数或过滤器会报错。
- `allowArrow` 仅允许对应函数直接接收表达式形式的箭头回调。编译阶段检查所有分支，试算时逻辑运算和内置 `IF` 按需取值。
- 公式字段的非空 `variables` 优先于 `formula.variables`，再回退到 `options.formulaVariables` 和同层字段。动作变量目录会合并事件变量、实例变量、可见的前序结果和循环变量。
- `trialContext` 可以是对象，或根据 `{ eventName, keyRoute }` 返回对象的函数。展开试算或重新读取时，实例数据覆盖试算快照的同名键。事件默认提供 `event.type` 和空的 `event.data`，公式字段沿用表单快照。修改试算数据只影响本次弹窗。
- 宿主可提供 `compile(source, { mode, compileDefault })` 返回求值函数。模式为 `expression` 或 `template`，后者接收占位符内部的源码。普通语法交给 `compileDefault(source)`。另可提供 `validateTemplate(text)` 检查完整模板，抛出带 `offset` 的错误，位置从零开始。自定义语法可通过 `references(source, mode)` 返回静态路径数组，例如 `[['event', 'data', 'result']]`。请仅注册可信的纯函数。
- 包入口导出 `compileExpression(source, formula)`、`compileTemplate(text, formula)` 和 `validateTemplateExpressions(text, formula)`。前两者返回接收数据的求值函数。单个占位符保留结果类型，混合文本返回字符串。保存事件只校验配置，试算不会执行事件动作。
