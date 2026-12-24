# 组件事件与动作 {#组件事件与动作配置方案}

点击地区后，先把地区名和成交额写入销售卡片，再高亮这张卡片。这个过程需要三份信息。模型决定面板中事件配置的位置，候选目录描述允许选择的目标和动作，实例数据记录用户选择的规则。

<ManualDemo name="event-action" title="为地区点击配置更新数据和高亮两个动作" height="740">

![点击地区后按顺序执行的两条动作配置](/images/configuration-types/event-action.png)

</ManualDemo>

<span id="_1-职责与数据边界"></span><span id="_2-1-面板如何获得可编辑的内容"></span><span id="_2-参考面板的实现分析"></span><span id="_3-1-字段和候选目录"></span><span id="_3-本项目的数据协议"></span>

## 第一步，放置事件控件

在组件模型中添加 [event-action](../types/event-action.md)。下例约定把事件表放在 `cmpEvent.onEvent`，也可以根据应用结构调整路径。

<<< ../examples/fields/event-action.json

<span id="_2-2-事件与动作的编辑事务"></span><span id="_2-3-动作弹窗、变量与保存"></span><span id="_3-4-新增一个组件特性动作"></span>

## 第二步，提供事件和目标

把下列 `events.json` 传给 JSONEditor 的 `options`。`sales` 是目标组件 ID，`highlight` 是销售卡片支持的业务动作。更新数据使用内置的 `setValue`。

<<< ../examples/events.json

| JSONEditor 选项 | 约定 |
| --- | --- |
| `options.events` | 元素包含 `eventName`、`eventLabel`，可附 `description`、`variables`。省略时提供初始化、点击、值变化、鼠标移入和鼠标移出。传入空数组禁用新增 |
| `options.variables` | 当前实例的上下文变量树。与当前事件的 `variables` 和前序动作输出一起展示。变量值使用完整路径，不读取同层表单字段 |
| `options.components` | 目标数组，每项含 `id`、`label` 和可选的 `actions` 字符串数组。默认模式省略时可手填 ID，空数组表示没有目标 |
| `options.cmpActions` | 组件特性动作定义数组，每项为 `EventActionOption`。空数组表示不提供额外的组件特性动作 |
| `options.includeDefaultActions` | 优先于字段的同名开关，默认开启。关闭后仅显示实例显式配置的动作 |

<span id="_3-2-保存后的事件表"></span><span id="_4-工程实现与验证"></span>

## 第三步，读取实例规则

在面板里选择「点击地区」，新增「更新组件数据」并选择「销售卡片」。从变量目录插入地区和成交额。再添加「高亮销售卡片」，打开高亮开关。核对 `onChange` 中的 `cmpEvent.onEvent.click`。

```json
{
  "actions": [
    {
      "actionType": "setValue",
      "componentId": "sales",
      "args": { "value": "${event.data.region} · ${event.data.total} 万元" }
    },
    {
      "actionType": "highlight",
      "componentId": "sales",
      "args": { "active": true }
    }
  ]
}
```

在[下载的示例工程](../guide/quick-start.md#下载示例工程)中，按[事件示例的入口写法](../types/index.md#run)直接回显这份规则。

保存动作时，条件和参数占位符中的表达式都按[公式语法](../guide/linkage.md#syntax)校验。例如条件可以填写 `event.data.total >= 80`，参数文本可以填写 `成交额 ${ROUND(event.data.total, 2)} 万元`。编辑器保留表达式，事件发生时由应用提供实际数据。

**应用负责执行动作。** 编辑器负责编辑和保存规则。发生点击时，应用查找 `click.actions`，按顺序读取目标、参数与条件，再由业务代码解析允许使用的变量并调用已注册的处理函数。事件变量只属于当前事件，前序动作产生的 `outputVar` 可供后面的动作引用。

例如地区为「华东」、成交额为 86 时，应用应将销售卡片更新为「华东 · 86 万元」，然后开启高亮。若面板能保存而页面没变化，请检查事件名称、目标组件 ID 和运行时处理函数。

<span id="_3-3-动作与参数"></span>

## 动作参数与目标筛选

| 分组 | 动作名 | 参数配置 |
| --- | --- | --- |
| 组件 | `setValue` | `args.value` 可为文本、JSON 标量、对象、数组或事件变量 |
| 组件 | `reload`、`show`、`hidden`、`enabled`、`disabled`、`reset`、`submit` | 刷新接收键值参数，状态切换等无需填写参数 |
| 页面 | `url`、`refresh`、`goBack` | 链接使用 `url`、`params` 和 `blank`，默认新窗口 |
| 弹窗消息 | `dialog`、`closeDialog`、`toast` | 打开与关闭指定组件，打开时可带参数。消息使用 `msg` 和 `msgType` |
| 服务 | `ajax` | `api` 和可选的 `params` |
| 其他 | `broadcast` | `eventName` 和可选的 `params` |
| 组件特性动作 | 实例 `options.cmpActions` 中定义的动作 | 按动作定义配置参数，通过目标组件的能力清单筛选 |

带目标的动作必须提供 `componentId`。选择目标和保存动作使用相同的筛选规则。

- **通用组件动作**包含更新组件数据、刷新组件、显示组件、隐藏组件、启用组件、禁用组件、重置组件和提交表单。即使组件的 `actions` 为空数组，这八个动作也可以选择该组件。
- **其他目标动作**在组件提供 `actions` 数组时，只允许选择列出该动作的组件。省略数组时，可使用目录中显式定义的目标动作。
- **动作目录**决定哪些动作出现在面板中。关闭「使用默认动作」后可单独选回通用组件动作，选回后仍可选择所有组件。

<span id="_3-5-注册通用动作"></span>

## 限定实例动作和重复行

多场景共用编辑器时，传入新的 `options` 切换目录。开启 `strictActions` 后只显示本实例的 `cmpActions`，忽略内置列表与全局注册。显式选回内置类型仍沿用其参数和目标要求。每个目标必须在 `actions` 中列出允许的动作，省略或传空数组都不授权。下面只有表单能提交，链接动作名原样保存为 `openlink`。

```js
const options = {
  strictActions: true,
  cmpActions: [
    { type: 'submit', label: '提交表单' },
    { type: 'openlink', label: '打开链接', fields: [{ name: 'url', label: '地址' }] }
  ],
  currentRows: ['order-2', 0],
  components: [
    { id: 'card', label: '卡片', actions: [] },
    { id: 'form', label: '明细', actions: ['submit'], targetRows: [['order-2', 0], ['order-2', 1]] }
  ]
}
```

组件的 `targetRows` 列出从外到内的完整行键路径。选择「跟随当前行」时动作省略 `targetRows`，宿主按当前行解析。固定到某一行时动作保存单条路径，例如 `targetRows: ['order-2', 1]`。数字和字符串行键不同。当前路径不匹配时必须明确选择，行被移除后面板提示失效。

## 注册通用动作

`registerEventAction` 与 `JSONEditor.registerEventAction` 使用同一份注册表。向任一方法传入一条动作定义，返回撤销该次注册的函数。注册前检查参数名、类型与重名，禁止替换内置或已注册的类型。目录增删会同步更新已打开的面板，撤销后再注册同名动作时，旧的清理函数不会影响新定义。

```js
import { registerEventAction } from '@wibetter/json-editor'

// 插件加载时注册，卸载时调用返回的 remove 函数。
const remove = registerEventAction({
  type: 'locate',
  label: '定位组件',
  target: true,
  fields: [{ name: 'animate', label: '平滑滚动', type: 'boolean', default: true }]
})
```

注册的通用动作默认归入「自定义动作」。默认模式下，带有 `target: true` 的通用动作可选择任一目标，无需写入各组件的能力清单。调用 `remove()` 后，已保存的定位动作仍保留在事件表中。注册仅描述配置交互，宿主负责处理已保存的规则。

**动作目录合并规则**

1. 按内置目录、注册的通用动作、实例 `options.cmpActions` 的顺序合并。相同 `type` 按属性覆盖，`fields` 数组整体替换，动作保留首次出现的位置。单份列表中的重复类型会提示错误。
2. 组件的 `actions` 只用于目标筛选。新增组件特性动作时，请在 `options.cmpActions` 中定义动作名、标签和所需参数。省略 `group` 时归入「组件特性动作」，显式分组按原名展示。
3. 关闭默认目录后仍可通过 `options.cmpActions` 选回个别内置动作。例如 `[{ "type": "setValue", "label": "更新销售卡片" }]` 沿用原动作的参数和必填校验。
4. 空目录会禁用添加动作。已保存但缺少定义的动作保留原始配置，可排序、删除，恢复定义后可继续编辑。

## 结构化动作参数

`options.cmpActions` 的每条动作可用 `schemaData` 描述 `args`。根节点为对象，`properties` 的键就是参数名。它和简写的 `fields` 二选一。模型只用于编辑，保存时仅输出填写的值。

```js
const action = {
  type: 'notify', label: '分组通知',
  schemaData: {
    type: 'object',
    properties: {
      send: { type: 'switch', title: '指定接收人', default: false },
      recipients: {
        type: 'array', title: '接收人', onShow: 'send', isRequired: true,
        items: { type: 'object', properties: {
          name: { type: 'input', title: '姓名', isRequired: true },
          channel: { type: 'select', title: '渠道', options: [
            { label: '邮件', value: 'email' }, { label: '站内信', value: 'inbox' }
          ] }
        } }
      }
    }
  }
}
```

支持 `input`、`textarea`、`select`、`switch`、`number`、`json`、`value`、`array`、`object`。显隐条件 `onShow` 读取同层参数，隐藏时跳过必填检查。文本中可插入公式模板，其他控件可切换到模板。模型的 `default` 只用于展示和联动，点击「采用默认值」才会写入。清空可选文本保存空字符串，点击「删除」移除对应的键。

通知动作可编辑 `args.msg` 和 `args.msgType`。请求动作把地址、方法、请求头和数据保存在 `args.api` 对象中，例如 `{"url":"/orders","method":"post","headers":{"X-ID":"${event.data.id}"},"data":{"page":1}}`。已有地址字符串可原样保存。配置过程中不会发出请求。

编辑同一动作保留未展示的参数和扩展属性。确认切换动作类型后会重新建立目标、参数和高级设置。取消关闭弹窗并丢弃草稿。字段或父容器设置 `readOnly: true` 后禁用事件和动作编辑。

## 嵌套动作

从「流程控制」选择条件分支、循环或并行分支，在区域内继续使用同一个动作弹窗。分支和子动作可以移动、复制、删除。子弹窗确认只更新上级草稿，最外层确认一次提交整棵树。外层取消会放弃全部未提交的修改。

| 动作目录中的 `flow` | 动作数据 | 作用域 |
| --- | --- | --- |
| `condition` | `branches[].expression` 和 `branches[].actions` | 顺序判断，最后一个分支可省略条件作为兜底 |
| `loop` | `args.items` 和 `actions` | 循环体可用 `item`、`index`，可通过 `args.itemVar`、`args.indexVar` 改名 |
| `parallel` | `branches[].actions` | 各分支可引用外层前序输出，互相不可见 |
| `break`、`continue` | 无子动作 | 仅在循环体内可用，不能从并行分支跳出外层循环 |

内置动作名与 `flow` 相同。自定义动作可以声明 `{ type: 'prepare', label: '准备数据', flow: 'parallel' }` 保留宿主的名称。每个分支和循环体至少包含一个动作。前序输出使用 `event.data.输出变量名`，分支或循环内的结果只供当前序列和它的子动作读取。编辑器按静态路径校验引用，运行时的数据与流程语义由宿主提供。

```json
{
  "actions": [
    { "actionType": "ajax", "args": { "api": { "url": "/orders" } }, "outputVar": "result" },
    {
      "actionType": "condition",
      "branches": [
        {
          "expression": "event.data.result.length > 0",
          "actions": [{
            "actionType": "loop",
            "args": { "items": "${event.data.result}" },
            "actions": [{ "actionType": "toast", "args": { "msg": "${item.title}" } }]
          }]
        },
        { "actions": [{ "actionType": "toast", "args": { "msg": "暂无订单" } }] }
      ]
    }
  ]
}
```

## 与公式字段共用扩展

通过 [options.formula](../types/input-formula.md#在同一实例中扩展公式和动作模板) 提供实例函数、过滤器、试算数据和编译钩子。参数中的模板会逐层校验，错误会指出动作、分支、参数路径和源码位置。试算公式只使用上下文快照，不会发起请求或运行流程。
