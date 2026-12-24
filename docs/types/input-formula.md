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
