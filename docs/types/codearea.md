# JavaScript 源码 `codearea`

## 何时使用

维护函数或脚本源码，需要静态语法检查时使用。字段值为 JavaScript 源码字符串。

## 代码演示

### 编写标题格式化函数

把 `name.trim()` 改为 `name.trim().toUpperCase()`。再临时删掉右花括号，检查语法提示，补回后核对下方源码。

<ManualDemo name="codearea" title="编写标题格式化函数" height="420">

![JavaScript 源码示例，编写标题格式化函数](/images/configuration-types/codearea.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/codearea.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `default` | string | 合法脚本源码，函数表达式需要符合脚本语法 |
| `readOnly` | boolean | 禁用源码编辑 |
| `description` | string | 说明宿主传入的参数和返回约定 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

补齐右花括号并提交后，`onChange` 返回以下完整对象。

```json
{
  "formatTitle": "function formatTitle(name) {\n  return name.trim().toUpperCase()\n}"
}
```

编辑阶段只做语法检查，不执行脚本。语法正确也可能存在未定义的变量。只需要算术和条件判断时，优先使用[公式](./input-formula.md)。
