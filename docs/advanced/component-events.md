# 组件事件与动作配置方案

在「事件」中为地区按钮添加「点击地区」，再配置「刷新销售图」和「更新摘要卡片」两个动作。用户可以选择目标、填写参数、调整顺序，并在源码视图检查保存的 JSON。完整的字段定义见[事件配置示例](../types/events.md#事件配置-event-action)。

## 1. 职责与数据边界

JSONEditor 负责编辑、校验和保存事件规则。确认修改时，编辑器只更新当前事件配置字段。业务组件之间的联动关系通过组件 ID 描述，编辑器里的其他配置字段不参与联动。

| 数据 | 示例 | 用途 |
| --- | --- | --- |
| 字段路径 | `cmpEvent.onEvent` | 按编辑器现有的字段路径写回事件表 |
| 事件名 | `click` | 标识事件表中的一条规则，同名事件共用一个动作列表 |
| 目标组件 ID | `sales` | 保存业务组件目录中选中的目标，与表单路径和数组下标无关 |
| 动作类型 | `setValue` | 对应动作目录中的 `type`，决定参数表单的内容 |

## 2. 参考面板的实现分析

### 2.1 面板如何获得可编辑的内容

`event-control/helper.tsx` 中的 `getEventControlConfig` 把编辑器管理器提供的能力组装成面板参数。这里有三份独立的目录。

- **事件目录**来自当前组件插件。插件可提供数组或根据当前组件配置动态生成数组。每个事件有机器名、展示名、触发说明和数据结构。表单控件还可以补充校验事件。
- **动作目录**来自 `actionsPanelManager.ts`。`registerActionPanel` 以分组标签组织动作，叶子由动作类型标识。相同分组内同名动作会替换已有描述。动作插件提供说明、参数面板和结果数据结构。宿主还可裁剪整棵目录。
- **目标目录**来自页面组件树。`eventControlConfigHelper.ts` 根据动作支持的组件、组件插件公开的方法、嵌套编辑范围等条件筛选候选节点。选择目标后才能确定专有动作和可赋值的数据字段。

事件表只保留用户已选的规则。编辑已有配置时，面板从实例选项和通用动作注册表读取候选目录。

### 2.2 事件与动作的编辑事务

`event-control/index.tsx` 将持久化的事件表、面板展开状态、弹窗草稿和动作关系分开管理。以下规则决定何时写回。

| 操作 | 关键实现 | 对结果的影响 |
| --- | --- | --- |
| 初次打开 | 构造函数读取已有值。缺省时 `generateEmptyDefault` 按 `defaultShow` 创建空列表 | 初次展示不需要主动触发保存 |
| 添加事件 | `addEvent` 检查菜单禁用状态，以事件名建立规则 | 同名事件只有一条规则，多个行为放在同一动作数组 |
| 修改事件设置 | `activeEventDialog` 把可选配置转成开关与输入值，`eventDialogSubmit` 再还原 | 关闭防抖或埋点时删除相应配置块，动作保持不变 |
| 新增或编辑动作 | `activeActionDialog` 准备上下文和初始表单。`onSubmit` 转换草稿，按新增或编辑分派 | 新增追加到末尾，编辑按索引替换。关闭弹窗清理临时作用域 |
| 排序 | `genSortPanel` 读取拖动前后索引，复原拖动库改动的 DOM，再移动数组项 | 以保存后的数组顺序回显列表 |
| 删除 | `delAction` 删除单条动作。`delEvent` 删除整个事件键。广播动作还维护广播目录 | 保留空数组时面板仍展示事件标题 |

### 2.3 动作弹窗、变量与保存

`action-config-dialog.tsx` 左侧按分组显示动作，搜索时递归收集匹配的叶子。选择动作后，右侧加载动作说明和专属表单，末尾展示通用高级设置。切换类型时清除原类型私有状态，避免把链接参数带到组件赋值中。最近使用的动作、搜索结果和候选组件树属于编辑体验。

`buildEventDataSchema` 按动作位置收集 `outputVar` 对应的变量。参考面板可能把当前动作的输出也列入候选。本项目提供实例上下文、事件声明的变量和排在当前动作之前的输出名，避免在参数中误选当前动作自身的输出。

`eventControlConfigHelper.ts` 负责在弹窗草稿与持久化格式之间转换。例如，页面参数在弹窗里显示为可增删的行，保存后变成键值对象。动作保留 ID、参数和表达式，搜索结果、组件树、临时控件状态留在面板内。

## 3. 本项目的数据协议

### 3.1 字段和候选目录

`event-action` 是对象值的叶子类型。手册和 Demo 默认使用「事件」分组（`cmpEvent`）下的 `onEvent` 字段，保存路径为 `cmpEvent.onEvent`。已有项目可以沿用自己的分组和字段名，JSONEditor 按 Schema 中的实际路径读写事件表。

SchemaEditor 仅配置字段展示和「使用默认动作」开关。JSONEditor 通过下列选项提供可选事件、变量和动作目录。各组件的事件规则随 `jsonData` 传入，示例见[事件配置](../types/events.md)。

| JSONEditor 选项 | 约定 |
| --- | --- |
| `options.events` | 元素包含 `eventName`、`eventLabel`，可附 `description`、`variables`。省略时提供初始化、点击、值变化、鼠标移入和鼠标移出。传入空数组禁用新增 |
| `options.variables` | 当前实例的上下文变量树。与当前事件的 `variables` 和前序动作输出一起展示。变量值使用完整路径，不读取同层表单字段 |
| `options.components` | 目标数组，每项含 `id`、`label` 和可选的 `actions` 字符串数组。无候选目标时允许手填组件 ID |
| `options.cmpActions` | 组件特性动作定义数组，每项为 `EventActionOption`。空数组表示不提供额外的组件特性动作 |
| `options.includeDefaultActions` | 优先于字段的同名开关，默认开启。关闭后只显示注册的通用扩展和显式配置的组件特性动作 |

### 3.2 保存后的事件表

首次打开时，面板从 `jsonData.cmpEvent.onEvent` 读取已有规则。未传事件表时从空对象开始。删除最后一个事件后，保留空对象，重新载入时仍可从「添加事件」开始。若 `event-action` 本身就是根字段，将事件表直接传给 `jsonData`。

下面的配置包含两条动作。第一条将输出变量命名为 `sales`，第二条在条件和参数中引用 `event.data.sales.total`。在面板中打开第二条动作时，公式候选中可以看到第一条动作的输出名。

```json
{
  "cmpEvent": {
    "onEvent": {
      "click": {
        "debounce": { "wait": 250 },
        "actions": [
          {
            "actionType": "reload",
            "componentId": "salesChart",
            "args": { "regionId": "${event.data.id}" },
            "outputVar": "sales"
          },
          {
            "actionType": "setValue",
            "componentId": "summary",
            "expression": "event.data.sales.total >= 0",
            "args": { "value": "${event.data.region} · ${event.data.sales.total} 万元" }
          }
        ]
      }
    }
  }
}
```

`actions` 数组保存面板中的排列顺序。删除、重命名或移动带有 `outputVar` 的动作后，需要检查其他动作中的引用。面板只检查公式语法，不能据此确认变量路径有效。

- 参数中的 `${...}` 按原文保存。切换到 JSON 模式可输入对象、数组、数字、布尔值和 `null`。
- 高级设置中的 `expression`、`stopPropagation` 和 `preventDefault` 可填写条件公式。空白项会移除，`true` 和 `false` 保存为布尔值。`ignoreError` 保留开关状态。
- 事件设置中的防抖时间 `debounce.wait` 为 0 到 10000 的整数，单位为毫秒。启用埋点后需填写 `track.id` 和 `track.name`。关闭对应开关并确认后移除该配置块。

### 3.3 动作与参数

| 分组 | 动作名 | 参数配置 |
| --- | --- | --- |
| 组件 | `setValue` | `args.value` 可为文本、JSON 标量、对象、数组或事件变量 |
| 组件 | `reload`、`show`、`hidden`、`enabled`、`disabled`、`reset`、`submit` | 刷新接收键值参数，状态切换等无需填写参数 |
| 页面 | `url`、`refresh`、`goBack` | 链接使用 `url`、`params` 和 `blank`，默认新窗口 |
| 弹窗消息 | `dialog`、`closeDialog`、`toast` | 打开与关闭指定组件，打开时可带参数。消息使用 `msg` |
| 服务 | `ajax` | `api` 和可选的 `params` |
| 其他 | `broadcast` | `eventName` 和可选的 `params` |
| 组件特性动作 | 默认模式下，组件 `actions` 中没有显式定义的名称 | 参数行转成 `args`，仅明确声明该动作的目标可选 |

带目标的动作必须提供 `componentId`。选择目标和保存动作使用相同的筛选规则。

- **通用组件动作**包含更新组件数据、刷新组件、显示组件、隐藏组件、启用组件、禁用组件、重置组件和提交表单。即使组件的 `actions` 为空数组，这八个动作也可以选择该组件。
- **其他目标动作**在组件提供 `actions` 数组时，只允许选择列出该动作的组件。省略数组时，可使用目录中显式定义的目标动作。由组件方法名推导的专有动作始终要求组件明确声明。
- **动作目录**决定哪些动作出现在面板中。关闭「使用默认动作」后可单独选回通用组件动作，选回后仍可选择所有组件。

### 3.4 新增一个组件特性动作

例如，用户点击地区后，销售卡片要高亮该地区。将下面的数组作为 `options.cmpActions` 传给当前 JSONEditor 实例。

```json
[
  {
    "type": "highlight",
    "label": "高亮销售卡片",
    "group": "组件特性动作",
    "description": "切换卡片的高亮状态并显示指定地区。",
    "target": true,
    "fields": [
      { "name": "active", "label": "开启高亮", "type": "boolean", "default": true },
      { "name": "region", "label": "地区", "required": true, "default": "${event.data.region}" }
    ],
    "params": true,
    "paramsLabel": "其他显示选项"
  }
]
```

在 `options.components` 中为销售卡片声明扩展动作，如 `[{ "id": "sales", "label": "销售卡片", "actions": ["highlight"] }]`。在点击事件下添加「高亮销售卡片」，选择目标，保留默认值，在「其他显示选项」里添加 `color` 并设为 `gold`。确认后，`cmpEvent.onEvent.click.actions` 增加下面这一项。

```json
{
  "actionType": "highlight",
  "componentId": "sales",
  "args": {
    "active": true,
    "region": "${event.data.region}",
    "params": { "color": "gold" }
  },
  "ignoreError": false
}
```

| 动作定义 | 规则 |
| --- | --- |
| `type`、`label` | 必填。前者持久化为 `actionType`，后者用于搜索和展示 |
| `group`、`description` | 可选分组和操作说明，分组省略时归入「组件特性动作」 |
| `target` | 为 `true` 时必须选择或填写目标，按组件能力过滤。省略或为 `false` 时隐藏目标输入 |
| `fields` | 固定参数数组，`name`、`label` 必填。每项支持 `required`、`default`、`placeholder` 和 `rows`（1 到 6）。按 `name` 写入 `args` |
| `fields[].type` | 默认 `text`，支持文本和公式模板。`value` 可切换为 JSON，`boolean` 使用开关。已保存的 `false` 和 `0` 优先于默认值 |
| `params`、`paramsLabel` | 启用可增删的键值行并指定标题。无固定参数时直接写入 `args`，有固定参数时写入 `args.params`，此时固定参数不能取名为 `params` |

### 3.5 注册通用动作

`registerEventAction` 与 `JSONEditor.registerEventAction` 使用同一份注册表。向任一方法传入一条动作定义，返回撤销该次注册的函数。注册前检查参数名、类型与重名，禁止替换内置或已注册的类型。目录增删会同步更新已打开的面板，撤销后再注册同名动作时，旧的清理函数不会影响新定义。

```js
import { registerEventAction } from '@wibetter/json-editor'

const remove = registerEventAction({
  type: 'locate',
  label: '定位组件',
  target: true,
  fields: [{ name: 'animate', label: '平滑滚动', type: 'boolean', default: true }]
})
```

注册的通用动作默认归入「自定义动作」。带有 `target: true` 的通用动作可选择任一目标，无需写入各组件的能力清单。调用 `remove()` 后，已保存的定位动作仍保留在事件表中。注册仅描述配置交互，宿主负责处理已保存的规则。

**目录合并与兼容**

1. 按内置目录、注册的通用动作、实例 `options.cmpActions` 的顺序合并。相同 `type` 按属性覆盖，`fields` 数组整体替换，动作保留首次出现的位置。单份列表中的重复类型会提示错误。
2. 默认模式下，组件能力清单中未提供定义的动作自动列入「组件特性动作」，仅声明了该名称的组件可选。关闭默认目录时停止推导。
3. 关闭默认目录后仍可通过 `options.cmpActions` 选回个别内置动作。例如 `[{ "type": "setValue", "label": "更新销售卡片" }]` 沿用原动作的参数和必填校验。
4. 空目录会禁用添加动作。已保存但缺少定义的动作保留原始配置，可排序、删除，恢复定义后可继续编辑。

迁移旧配置时，将 `options.eventComponents` 改为 `options.components`，将 `options.eventActions` 或 `options.actions` 改为 `options.cmpActions`，旧别名已移除。原先在字段上配置的动作目录 `actions` 也移到 `options.cmpActions`，字段的 `events`、`variables` 和 `components` 移到同名实例选项。组件能力清单 `components[].actions` 和已保存的 `cmpEvent.onEvent.click.actions` 保持原有结构。

## 4. 工程实现与验证

| 位置 | 维护职责 |
| --- | --- |
| `json-utils/src/data/initSchemaEntity/EventAction.ts`、`TypeDataList.ts` | 初始模板和内置目录 |
| `json-utils/src/function/schema2json.ts`、`getExpectType.ts` | 将事件表作为完整对象深拷贝，保留显式清空与嵌套参数 |
| `json-schema-editor/src/customSchema/eventAction.ts` | 注册最小事件字段及「使用默认动作」开关 |
| `json-editor/src/customRenderers/index.ts`、`EventAction/lazy.ts` | 完整与轻量入口统一注册，轻量入口按需加载事件面板 |
| `json-editor/src/customRenderers/EventAction/index.tsx`、`RulePanel.tsx`、`EventSettings.tsx` | 类组件复用 `Field` 和 Store，按路径恢复缓存，分别管理事件表、单个事件和设置草稿 |
| `EventAction/defaultActions.ts`、`catalog.ts` | 内置定义与用户配置共用协议，`ActionCatalog` 负责合并、校验、搜索和目标过滤 |
| `EventAction/ActionDialog.tsx`、`ValueInput.tsx`、`draft.ts` | 弹窗与公式输入类组件管理临时状态，`ActionDraft` 负责回显、参数校验与提交 |
| `EventAction/types.ts` | 定义可从包入口导入的配置类型 `ComponentEvents`、`EventRule` 和 `ComponentAction` |
| `EventAction/validation.ts` | 检查名称、嵌套参数键和模板语法，保留参数原值 |
| `demo/IndexDemo.jsx` | 用 `jsonData.cmpEvent.onEvent` 回显更新数据和高亮两条动作，另提供可添加的「初始化」事件及「导出数据」通用动作 |

新增动作时提供目录定义即可。新增参数控件种类时，再同步扩展 `EventActionField`、表单渲染和草稿转换。源码模式允许直接修改 JSON，导入外部配置时应单独检查数据结构。

**验收步骤**

- 在设计器中选择「事件配置」，确认可以配置字段展示和「使用默认动作」。传入已有事件表，检查动作顺序，再切换到未配置事件的组件，确认面板清空。
- 为目标组件分别省略 `actions`、配置空数组和只声明扩展动作，确认八个通用动作均可选择这些组件并保存。
- 关闭默认目录，添加自定义类型，检查分组、必填提示和开关回显。删除动作定义后检查旧规则是否保留。
- 在表单中重复打开事件菜单，已添加的事件应禁用。取消动作草稿和展开折叠均应保留已保存的值。
- 调整动作顺序后对照源码视图，检查模板、条件和目标 ID。清空事件后重新加载，确认 `cmpEvent.onEvent` 保持为 `{}`。
- 使用 `npm test` 和 `npm run typecheck` 检查转换及类型。`npm run test:consumer` 中的 `tests/consumer-event-action.js` 覆盖设计器、完整入口及轻量入口的配置交互。
