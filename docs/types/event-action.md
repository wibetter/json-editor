# 事件配置 `event-action`

## 何时使用

设计组件触发事件后的动作顺序、参数和目标组件。字段值为以事件名为键的规则对象。

## 代码演示

### 点击地区后更新并高亮卡片

展开「点击地区」，查看更新数据与高亮两个动作。调整顺序后，在 `cmpEvent.onEvent.click.actions` 中核对顺序及目标 ID。

<ManualDemo name="event-action" title="点击地区后更新并高亮卡片" height="750">

![事件配置示例，点击地区后更新并高亮卡片](/images/configuration-types/event-action.png)

</ManualDemo>

### 提供候选目录

将下列对象传给 JSONEditor 的 `options`。目标 `sales` 支持业务动作 `highlight`，点击事件提供地区和成交额两个变量。目录和每个实例保存的事件规则分开管理。

<<< ../examples/events.json

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/event-action.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `options.events` | 数组 | 当前组件可触发的事件及变量 |
| `options.components` | 数组 | 可选择的目标组件及支持的动作 |
| `options.cmpActions` | 数组 | 业务动作、参数定义和目标要求 |
| `options.strictActions` | boolean | 只使用实例动作目录和显式目标白名单 |
| `options.currentRows` | 数组 | 重复项从外到内的当前行键路径，见[目标行配置](../advanced/component-events.md#限定实例动作和重复行) |
| `options.variables` | 数组 | 实例共享上下文变量 |
| `includeDefaultActions` | boolean | 默认启用内置和全局注册动作，实例同名选项优先 |
| `options.formula` | 对象 | 公式编译、模板校验、函数和试算数据 |
| `readOnly` | boolean | 禁用事件和动作编辑 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

示例启动时把下方对象作为 `jsonData` 回显。 另需传入上面的事件目录。修改后，在 `onChange` 返回的完整对象中查看 `cmpEvent`。

```json
{
  "cmpEvent": {
    "onEvent": {
      "click": {
        "actions": [
          {
            "actionType": "setValue",
            "componentId": "sales",
            "args": {
              "value": "${event.data.region} · ${event.data.total} 万元"
            }
          },
          {
            "actionType": "highlight",
            "componentId": "sales",
            "args": {
              "active": true
            }
          }
        ]
      }
    }
  }
}
```

配置页只编辑规则。应用在事件触发时读取参数、解析变量并依次调用目标组件。见[配置事件和扩展动作](../advanced/component-events.md)。
