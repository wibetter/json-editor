# 事件动作配置类型实现分析与完善建议

> 评审范围为 `@wibetter/json-editor` 的 `event-action` 配置类型、Schema 设计器、数据转换和相关测试。验证记录基于 Git 基准 `196841c` 及评审时工作区中的事件配置实现。

**总体判断**　面板已经支持为业务组件编排事件和动作，并能将配置保存到 `cmpEvent.onEvent`。复杂场景下仍需完善数据可靠性、动作扩展能力、变量管理和配置体验。

建议优先修复已经复现的缓存覆盖其他组件事件配置、只读模式意外写回、动态更新动作目录导致草稿丢失等问题。

下文给出的扩展协议和目录调整均为设计建议。现有配置方式见[组件事件与动作配置方案](../../../docs/advanced/component-events.md)。

## 一、整体评审结论

| 检查维度 | 评审结论 | 说明 |
|---|---|---|
| 架构设计 | 良好 | 配置面板、动作目录、草稿转换和配置校验各自独立 |
| 代码结构 | 良好 | 类组件拆分合理，主要方法具有注释 |
| 动作可扩展性 | 有待完善 | 支持数据驱动扩展，但复杂动作配置能力不足 |
| 配置交互 | 有待完善 | 缺少动作依赖检查、失效提示和单条配置预览 |
| 数据可靠性 | **存在问题** | 已复现缓存覆盖、参数转换丢失、草稿丢失 |
| 兼容性与破坏性改动 | 存在风险 | 未发现对原有普通配置类型的明确破坏，但事件配置自身存在数据兼容问题 |
| 性能 | 存在重复计算 | 动作目录重复构建、目标组件重复遍历、组件重复挂载 |
| 内存使用 | 仍需验证 | 需要关注动态文档切换时的共享缓存增长 |
| 测试覆盖 | 基础较好 | 常规流程已覆盖，异常和复杂场景覆盖不足 |

本次主要评估当前实现及其与现有编辑器机制的兼容性。P1 表示关键路径存在错误写入等高影响问题，P2 表示特定合理场景下可触发的功能错误。后续增强项的高、中优先级用于安排开发顺序。

## 二、当前实现架构分析

### 2.1 目录结构

当前核心代码位于 [customRenderers/EventAction](../src/customRenderers/EventAction)。

```text
packages/json-editor/src/customRenderers/
├── index.ts
└── EventAction/
    ├── index.tsx
    ├── RulePanel.tsx
    ├── ActionDialog.tsx
    ├── EventSettings.tsx
    ├── ValueInput.tsx
    ├── catalog.ts
    ├── defaultActions.ts
    ├── draft.ts
    ├── types.ts
    ├── validation.ts
    ├── lazy.ts
    └── index.scss
```

| 文件 | 当前职责 | 评价 |
|---|---|---|
| [index.tsx](../src/customRenderers/EventAction/index.tsx) | 事件配置入口、数据读取、事件增删、缓存恢复 | 应进一步分离数据校验和缓存控制 |
| [RulePanel.tsx](../src/customRenderers/EventAction/RulePanel.tsx) | 单个事件、动作列表、排序、删除 | 缺少动作依赖管理 |
| [ActionDialog.tsx](../src/customRenderers/EventAction/ActionDialog.tsx) | 动作选择、参数配置、高级设置 | 承担的职责较多 |
| [EventSettings.tsx](../src/customRenderers/EventAction/EventSettings.tsx) | 防抖及埋点设置 | 功能相对独立 |
| [ValueInput.tsx](../src/customRenderers/EventAction/ValueInput.tsx) | 文本、JSON、公式参数输入 | 输入类型有限 |
| [catalog.ts](../src/customRenderers/EventAction/catalog.ts) | 动作目录合并、检索、校验、能力过滤 | 扩展基础较好 |
| [defaultActions.ts](../src/customRenderers/EventAction/defaultActions.ts) | 内置动作配置数据 | 已实现数据驱动 |
| [draft.ts](../src/customRenderers/EventAction/draft.ts) | 动作草稿、参数转换、提交校验 | 存在参数往返一致性问题 |
| [lazy.ts](../src/customRenderers/EventAction/lazy.ts) | 轻量入口按需加载事件配置面板 | 与完整入口共用面板实现 |
| [index.scss](../src/customRenderers/EventAction/index.scss) | 事件列表、动作弹窗和窄屏布局 | 局部样式通过类名隔离 |
| [types.ts](../src/customRenderers/EventAction/types.ts) | 描述事件表、事件规则和动作配置 | 面板和对外声明共用同一份类型 |
| [validation.ts](../src/customRenderers/EventAction/validation.ts) | 校验名称、嵌套参数和模板语法 | 尚未检查跨动作的变量依赖 |

当前事件相关 UI 组件均采用类组件实现。动作目录、草稿转换与参数校验也使用类封装。

### 2.2 当前事件配置流程

```mermaid
flowchart TD
    A[Schema 设计器] --> B[事件配置类型 event-action]
    B --> C[EventAction 事件面板]

    D[默认动作目录] --> E[ActionCatalog]
    F[实例共享动作] --> E
    G[字段自定义动作] --> E
    H[业务组件目录] --> E

    E --> C
    C --> I[添加事件]
    I --> J[RulePanel]
    J --> K[添加或编辑动作]
    K --> L[ActionDialog]
    L --> M[ActionDraft 参数校验]
    M --> N[写入 cmpEvent.onEvent]
```

配置面板从 Schema 和实例选项获取候选目录。用户确认动作后，面板将规则表写回当前事件字段。公式模板保留原文，目录、搜索结果和未提交的草稿不进入 `cmpEvent.onEvent`。其他编辑器字段不参与业务组件联动。

### 2.3 当前数据协议

目前存在三种不同用途的 `actions`。

| 所在位置 | 数据作用 |
|---|---|
| `schema.actions` | 声明面板可选择的动作类型 |
| `schema.components[].actions` | 声明目标组件支持的扩展动作，八个通用组件动作默认可用 |
| `jsonData.cmpEvent.onEvent.click.actions` | 按面板顺序保存已选动作 |

下例给点击事件配置了两条动作，分别对应销售组件的数据设置和图表刷新。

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
              "value": "${event.data.region}"
            }
          },
          {
            "actionType": "reload",
            "componentId": "chart"
          }
        ]
      }
    }
  }
}
```

当前协议适合保存为 JSON，后续可以完善动作描述、规则校验和配置版本兼容。

## 三、需要优先修复的问题

以下问题具有明确的源码依据，其中部分已经通过实际运行复现。

### 3.1 P1　数组删除后，事件配置可能被其他行的缓存覆盖

**严重程度高，已通过浏览器复现。**

相关实现涉及 [EventAction/index.tsx](../src/customRenderers/EventAction/index.tsx)、[mixins/index.ts](../src/mixins/index.ts)、[JSONEditorStore.ts 的缓存写入](../src/store/JSONEditorStore.ts)和[数组删除逻辑](../src/store/JSONEditorStore.ts)。

#### 当前实现

事件配置沿用了通用字段的缓存机制。

```typescript
componentDidMount() {
  if (this.props.keyRoute) {
    catchJsonDataByWebCache.call(this, this.props.keyRoute);
  }
}
```

缓存键由 `editorKey`、`keyRoute` 和 `type` 组成。

```text
json-editor-rows-0-onEvent-event-action
json-editor-rows-1-onEvent-event-action
```

数组删除、插入时会发生索引变化，原来的缓存仍然绑定在旧索引上。

#### 实际复现结果

初始有两行配置。

| 数组位置 | 业务组件 | 事件动作 | 防抖 |
|---|---|---|---|
| 0 | A | 显示组件 A | 无 |
| 1 | B | 显示组件 B | 无 |

修改第一行，设置防抖为 300 ms，然后删除第一行。实际观察到的数据变更顺序如下。

```text
第一次写入    A(300 ms)、B
删除第一行    B
缓存恢复后    A(300 ms)
```

第二行原有的事件规则被已经删除的第一行覆盖。这会造成业务组件之间的联动关系错误，甚至在用户不知情的情况下保存错误配置。

#### 建议方案

- 事件配置优先使用当前 Store 中已经存在的数据。
- 数组项缓存使用稳定的业务组件 ID 或行标识。
- 删除、插入、排序时同步处理无效缓存。
- 事件字段恢复缓存前检查配置所属组件身份。
- 增加数组增删和重新排列的专项测试。

当前可以通过 `options.cache = false` 临时规避该问题。该开关也会关闭当前编辑器的其他表单值和面板状态缓存。

这个问题的根因涉及编辑器已有的通用缓存机制，事件配置接入后继承了该风险。

### 3.2 P1　只读模式仍可能修改事件配置

**严重程度高，已通过浏览器复现。**

[正常的事件编辑操作](../src/customRenderers/EventAction/index.tsx)存在只读保护。

```typescript
if (targetJsonSchema.readOnly) return;
```

但[缓存恢复](../src/mixins/index.ts)直接调用 Store。

```typescript
updateFormValueData(keyRoute, cachedValue);
```

该路径绕过了事件配置组件的只读判断。

#### 实际复现

1. 编辑组件 A 的事件配置。
2. 使用相同 `editorKey` 和字段路径重新打开配置。
3. 外部传入组件 B 的事件数据，并指定 `readOnly: true`。
4. 外部数据时间戳早于缓存时间戳。

组件 B 的事件配置显示为组件 A 的配置，只读状态下仍然触发了 `onChange`，外部业务数据存在被意外覆盖的风险。

#### 建议方案

将只读判断前移到缓存恢复入口，同时对恢复数据的更新行为进行区分。

| 操作 | 是否允许写回 |
|---|---|
| 用户编辑 | 可编辑状态下允许 |
| 用户确认动作 | 可编辑状态下允许 |
| 只读模式初始化 | 禁止 |
| 只读模式恢复缓存 | 禁止 |
| 外部受控数据更新 | 仅同步展示 |

建议将本问题与上一项缓存身份问题统一处理。处理前应为不同文档提供独立的 `editorKey`，必要时关闭缓存。

### 3.3 P2　动态更新动作目录会导致未保存的草稿丢失

**已通过浏览器复现。**

相关代码位于 [RulePanel.tsx](../src/customRenderers/EventAction/RulePanel.tsx)。

```tsx
<ActionDialog
  key={JSON.stringify(Array.from(catalog.actions.values()))}
  catalog={catalog}
  {...otherProps}
/>
```

当前使用整个动作目录的序列化结果作为 React 组件的 `key`。当宿主动态增加一个动作、更新一个动作名称或修改其他动作配置时，React 会重新挂载弹窗组件。

#### 实际复现

打开动作配置弹窗，在输出变量中填写 `unsaved`，随后通过 `options.eventActions` 增加一个与当前动作无关的新类型。

| 操作 | 输出变量 |
|---|---|
| 目录更新前 | `unsaved` |
| 目录更新后 | 空字符串 |

未保存内容被直接清空。

#### 建议方案

使用当前事件名称、当前动作唯一标识和当前编辑会话标识保持弹窗身份稳定。目录变化时根据影响范围进行处理。

| 变化情况 | 建议行为 |
|---|---|
| 新增其他动作 | 保留当前草稿 |
| 修改其他动作名称 | 保留当前草稿 |
| 修改当前动作说明 | 更新说明，保留输入 |
| 修改当前动作参数结构 | 合并兼容字段，提示不兼容字段 |
| 删除当前动作类型 | 保留现有草稿并提示该类型已失效 |

### 3.4 P2　动作参数保存与回显不完全一致

**已通过独立样例和浏览器复现。**

相关代码位于 [draft.ts](../src/customRenderers/EventAction/draft.ts)。当前参数草稿结构如下。

```typescript
interface ValueDraft {
  source: string;
  json: boolean;
}
```

这个结构只能区分文本与 JSON，无法完整表示参数的输入意图。

#### 问题一　空字符串无法正常往返编辑

例如，希望通过组件联动清空目标输入框。

```json
{
  "actionType": "setValue",
  "componentId": "input1",
  "args": {
    "value": ""
  }
}
```

1. 使用 JSON 模式输入 `""`，第一次能够成功保存。
2. 重新打开动作配置弹窗。
3. 原有空字符串被转换为普通文本空值。
4. 再次点击确认，提示“请填写组件数据”。

一个已经合法保存的业务动作无法直接再次保存。

#### 问题二　布尔类型可能丢失动态表达式

当前代码使用以下方式处理布尔值。

```typescript
field.type === 'boolean' ? value === true : value
```

假设业务数据中包含下面的表达式。

```json
{
  "active": "${event.data.active}"
}
```

重新编辑并保存后，实际结果会变成固定布尔值。

```json
{
  "active": false
}
```

#### 问题三　可选参数中的空字符串被删除

目前提交时会执行以下逻辑。

```typescript
if (!value.source.trim()) {
  if (field.required) {
    throw Error('请填写' + field.label);
  }
  delete args[field.name];
}
```

因此无法明确区分未配置参数、参数值为空字符串和主动清空参数三种业务含义。

#### 建议方案

扩展参数草稿的数据类型。

```typescript
interface ActionValueDraft {
  mode: 'literal' | 'json' | 'expression';
  valueType:
    | 'string'
    | 'number'
    | 'boolean'
    | 'object'
    | 'array'
    | 'null';
  source: string;
  configured: boolean;
}
```

保持现有保存格式，增强配置阶段的数据表达能力。

### 3.5 P2　缺少完整的事件配置数据校验

相关代码位于 [EventAction/index.tsx](../src/customRenderers/EventAction/index.tsx)。

当前入口只检查了事件表结构、动作数组及 `actionType` 是否为字符串。

```typescript
if (
  !Array.isArray(rule?.actions) ||
  rule.actions.some(
    action => typeof action?.actionType !== 'string'
  )
) {
  throw Error('请检查事件的 actions 列表：' + name);
}
```

虽然在弹窗提交时会执行部分校验，但外部直接传入的事件数据可能绕过这些校验。

| 属性 | 缺失的检查 |
|---|---|
| `debounce.wait` | 是否为合法整数、是否超过范围 |
| `track.id` | 是否为字符串 |
| `componentId` | 是否为合法的业务组件标识 |
| `args` | 是否符合当前动作的参数定义 |
| `expression` | 类型与公式是否合法 |
| `outputVar` | 是否重名、是否覆盖事件输入 |
| `ignoreError` | 是否为布尔值 |
| `stopPropagation` | 类型与表达式是否合法 |
| `preventDefault` | 类型与表达式是否合法 |

#### 已复现的异常

外部传入以下配置。

```json
{
  "click": {
    "actions": [],
    "debounce": {
      "wait": {
        "value": 300
      }
    }
  }
}
```

该数据可以通过当前入口校验。在 [RulePanel.tsx](../src/customRenderers/EventAction/RulePanel.tsx)直接渲染 `wait` 时，会产生 React 渲染异常。浏览器验证中，外层错误边界捕获了错误，事件配置区域无法继续正常展示。

#### 建议方案

在 [EventConfigValidator](../src/customRenderers/EventAction/validation.ts) 已有的名称、参数和模板检查基础上，逐步补充完整的事件表校验。

```text
EventConfigValidator
├── validateCatalog()
├── validateEvents()
├── validateRule()
├── validateAction()
├── validateArguments()
├── validateExpression()
└── validateDependencies()
```

建议在以下环节检查配置。

1. 加载外部数据时检查事件表和动作结构。
2. 确认弹窗时检查目标、参数及条件。
3. 导入 JSON 或调整动作顺序后检查整张表的引用关系。

对于已经存在但不合法的数据，建议保留原始内容，标明错误位置，并允许用户修复。

## 四、动作配置能力方面的不足

### 4.1 动作参数配置能力过于简单

这是当前功能扩展方面最值得投入的部分。当前动作参数定义位于 [catalog.ts](../src/customRenderers/EventAction/catalog.ts)。

```typescript
export interface EventActionField {
  name: string;
  label: string;
  type?: 'text' | 'value' | 'boolean';
  required?: boolean;
  default?: unknown;
  placeholder?: string;
  rows?: number;
}
```

目前只支持三种类型。

| 参数类型 | 当前能力 |
|---|---|
| `text` | 文本、公式模板 |
| `value` | 文本、JSON、公式模板 |
| `boolean` | 开关 |

这些类型已能满足简单动作。真实的图表组件还可能需要切换图表类型、修改数据查询条件、修改图表标题、设置图表配色、高亮指定数据系列、设置排序方式、切换数据源、设置钻取层级等动作。

这些动作分别需要下拉选择、数字输入、颜色选择、对象编辑、数组编辑等不同的配置能力。

#### 建议充分复用现有 JSONEditor 的配置类型

建议将动作参数升级为 Schema 驱动的配置表单。下面以切换图表类型为例。

```json
{
  "type": "changeChartType",
  "label": "切换图表类型",
  "group": "图表动作",
  "target": true,
  "argsSchema": {
    "type": "object",
    "properties": {
      "chartType": {
        "type": "select",
        "title": "图表类型",
        "options": [
          {
            "label": "柱状图",
            "value": "bar"
          },
          {
            "label": "折线图",
            "value": "line"
          }
        ]
      },
      "animation": {
        "type": "boolean",
        "title": "开启动画",
        "default": true
      },
      "duration": {
        "type": "number",
        "title": "动画时长",
        "default": 300
      }
    }
  }
}
```

这样可以直接利用已有的配置渲染能力。

| 参数配置能力 | 当前实现 | 建议实现 |
|---|---|---|
| 文本输入 | 支持 | 保留 |
| JSON 输入 | 支持 | 保留 |
| 布尔开关 | 支持 | 保留 |
| 数字输入 | 不支持专用控件 | 复用 `number` |
| 下拉选择 | 不支持 | 复用 `select` |
| 颜色选择 | 不支持 | 复用 `color` |
| 日期选择 | 不支持 | 复用 `date` |
| 数组编辑 | 不支持专用控件 | 复用 `array` |
| 对象编辑 | 不支持专用控件 | 复用 `object` |
| 公式编辑 | 部分支持 | 增强 `input-formula` |
| 自定义参数组件 | 不支持 | 支持已注册的自定义配置类型 |

同时保留现有 `fields` 配置方式，兼容已经使用的动作定义。

动作参数表单应拥有独立的草稿数据和变量作用域，避免引入外层配置字段参与业务联动。

### 4.2 动作目录与目标组件能力没有充分结合

当前 [ActionDialog.tsx](../src/customRenderers/EventAction/ActionDialog.tsx)已经根据动作过滤目标组件，但是左侧可用动作目录仍然展示了所有动作。

例如，当前业务画布只有一个组件。

```json
{
  "id": "sales",
  "label": "销售卡片",
  "actions": []
}
```

所有组件默认支持更新组件数据、刷新组件、显示组件、隐藏组件、启用组件、禁用组件、重置组件和提交表单。上例使用空数组，仍能为这八个动作选择销售卡片。对于「打开弹窗」和「关闭弹窗」，左侧目录仍会显示动作，用户进入配置后才发现没有可选目标。

#### 建议方案

动作目录增加可用性判断。

| 场景 | 建议行为 |
|---|---|
| 存在支持该动作的目标组件 | 正常展示 |
| 当前所有目标组件都不支持 | 禁用并提示原因 |
| 宿主明确禁止该动作 | 隐藏 |
| 宿主尚未提供组件目录 | 根据配置决定是否允许手填 ID |
| 已保存动作的目标组件被删除 | 标记为失效，允许重新选择 |

还可以增加两种配置入口。

```text
方式一    选择动作 → 选择支持该动作的组件

方式二    选择目标组件 → 选择该组件支持的动作
```

对于组件类型较多的低代码画布，第二种方式尤其有价值。

### 4.3 组件动作能力描述不够完善

当前目标组件配置如下。

```typescript
interface EventComponent {
  id: string;
  label: string;
  actions?: string[];
}
```

组件只能声明自己支持哪些动作名称，缺少以下信息。

- 组件类型。
- 所属页面及容器。
- 父子层级。
- 组件动作详细说明。
- 动作参数定义。
- 动作返回值结构。
- 动作是否可用。
- 组件是否允许作为当前事件的目标。

建议扩展为组件能力描述。

```typescript
interface EventComponent {
  id: string;
  label: string;
  componentType?: string;
  parentId?: string;
  disabled?: boolean;
  actions?: string[];
  actionDefinitions?: EventActionOption[];
  children?: EventComponent[];
}
```

这样可以进一步支持按页面组件树选择目标、按组件类型筛选目标、为不同组件提供专属动作，以及为同名动作提供不同参数配置。

例如，地图组件和表格组件都支持 `reload`，但两者要求的参数可能完全不同。当前全局按动作名称定义参数的方式难以满足这种需求。

### 4.4 动作目录缺少可视化管理能力

目前在 [eventAction.ts](../../json-schema-editor/src/customSchema/eventAction.ts) 中，可用事件、可用动作、目标组件和默认事件都使用 JSON 类型配置。默认事件直接填写以事件名为键的对象，JSONEditor 中的事件列表和动作弹窗负责可视化编辑。

技术人员可以直接编写 JSON，但普通配置人员需要了解内部数据协议。建议后续支持可视化动作管理。

```text
可用动作
├── 使用默认动作    [开关]
├── 自定义动作
│   ├── 高亮组件
│   │   ├── 动作标识
│   │   ├── 动作名称
│   │   ├── 动作分组
│   │   ├── 动作说明
│   │   ├── 是否需要目标组件
│   │   └── 参数配置
│   └── + 添加动作
└── JSON 源码编辑
```

源码模式可以继续保留，方便批量导入与高级配置。

## 五、变量与表达式管理方面的不足

### 5.1 动作之间缺少依赖关系检查

前一个动作填写的 `outputVar` 会出现在后续动作的变量候选中。以下片段展示这种配置引用，省略请求地址等业务参数。

```json
{
  "actions": [
    {
      "actionType": "ajax",
      "outputVar": "salesResult"
    },
    {
      "actionType": "setValue",
      "componentId": "chart",
      "args": {
        "value": "${event.data.salesResult}"
      }
    }
  ]
}
```

当前动作排序逻辑只对数组进行移动。

```typescript
const next = rule.actions.slice();

next.splice(
  to,
  0,
  next.splice(from, 1)[0]
);
```

相关代码位于 [RulePanel.tsx](../src/customRenderers/EventAction/RulePanel.tsx)。

| 操作 | 当前行为 |
|---|---|
| 将第二个动作移动到第一个动作之前 | 允许保存 |
| 删除提供输出变量的动作 | 允许删除 |
| 修改输出变量名称 | 下游引用不会同步更新 |
| 两个动作使用相同输出变量 | 可以保存，引用无法区分来源 |
| 输出变量与事件原始字段重名 | 缺少名称冲突提示 |
| 引用带条件的前置动作输出 | 公式编辑器没有标记该引用的可选性 |

排序只改变数组顺序。动作移动或删除后，已经填写的参数模板仍保留旧引用。

#### 建议方案

新增动作依赖分析能力，建立输出变量与引用动作之间的关系。

```mermaid
flowchart LR
    A[动作一 请求数据] -->|输出 salesResult| B[动作二 更新销售图表]
    A -->|输出 salesResult| C[动作三 更新销售卡片]
    B -->|输出 chartResult| D[动作四 消息提醒]
```

在用户操作时进行检查。

- 删除动作前提示受影响的其他动作。
- 移动动作前检查是否违反依赖顺序。
- 重命名变量时提供同步修改引用的选项。
- 输出变量与已有变量冲突时提示。
- 条件动作产生的可选输出增加风险提示。

对于能够静态确认的失效引用，应尽量在配置阶段发现。

### 5.2 动作返回值缺少结构描述

目前公式变量目录通过 [ActionDialog.tsx](../src/customRenderers/EventAction/ActionDialog.tsx)生成。

假设某个动作返回如下数据。

```json
{
  "total": 86000,
  "region": "浙江",
  "items": []
}
```

用户只能在变量面板中看到 `event.data.salesResult`，无法直接看到以下成员。

```text
event.data.salesResult.total
event.data.salesResult.region
event.data.salesResult.items
```

建议在动作定义中增加 `outputSchema` 或 `outputVariables`。

```json
{
  "type": "querySales",
  "label": "查询销售数据",
  "outputSchema": {
    "type": "object",
    "properties": {
      "total": {
        "type": "number",
        "title": "成交额"
      },
      "region": {
        "type": "input",
        "title": "地区名称"
      }
    }
  }
}
```

变量面板即可生成树形结构。

```text
事件变量
├── 事件名称
├── 事件数据
│   ├── 地区
│   └── 查询时间
└── 前置动作结果
    └── salesResult
        ├── 成交额
        └── 地区名称
```

这可以降低用户手写变量路径的成本。

### 5.3 输出变量名与事件字段可能重名

如果事件目录声明了 `event.data.region`，用户又在某个动作的输出变量中填写 `region`，后续动作的变量候选将出现含义不明确的同名路径。

建议在提交动作前比较事件变量路径、其他动作的输出名和当前输出名。发现冲突时，应指出名称来源并提示用户修改。编辑已有动作时需排除自身，避免误报。

### 5.4 表达式参数解析存在边界问题

相关代码位于 [validation.ts](../src/customRenderers/EventAction/validation.ts) 的 `validateArgument`。

当前通过查找第一个右花括号来确定公式结束位置。

```typescript
const close = value.indexOf('}', open + 2);
```

公式字符串内部的右花括号可能使模板提前结束。例如，公式编译器支持下面的条件。

```javascript
event.data.region === "}"
```

但作为动作参数模板，实际验证会产生解析错误。

```text
${event.data.region === "}"}
```

[公式输入组件](../src/customRenderers/EventAction/ValueInput.tsx) 使用正则表达式定位占位符，提交校验则使用字符串查找。两处逻辑分别维护。

建议抽取统一的模板解析类，供以下模块复用。

- 公式编辑器。
- 动作参数校验。
- 变量依赖提取。
- 变量重命名。

### 5.5 公式试算缺少业务模拟数据

当前 [ValueInput.tsx](../src/customRenderers/EventAction/ValueInput.tsx)使用的默认试算上下文如下。

```typescript
{
  event: {
    type: eventName,
    data: {}
  }
}
```

用户虽然能够选择业务变量，但是默认试算时没有对应数据，需要手动填写上下文。

建议支持事件示例数据。

```json
{
  "eventName": "click",
  "eventLabel": "点击地区",
  "exampleData": {
    "region": "浙江",
    "total": 86000
  }
}
```

结合动作的返回值示例，使用户能够直接试算表达式。

## 六、配置交互体验方面的不足

### 6.1 动作列表展示信息不足

目前动作列表主要展示动作名称和目标组件名称。对于多个相同动作，很难直接区分。

```text
1. 更新组件数据    销售卡片
2. 更新组件数据    销售卡片
3. 更新组件数据    销售卡片
```

建议增加动作摘要配置能力。

```text
1. 更新组件数据
   目标    销售卡片
   参数    成交额 = event.data.total

2. 更新组件数据
   目标    销售卡片
   参数    地区 = event.data.region
   条件    event.data.total > 0
```

动作定义支持自定义摘要模板。

```json
{
  "type": "setValue",
  "label": "更新组件数据",
  "summary": "设置 ${component.label} 的数据为 ${args.value}"
}
```

摘要仅供面板展示，应保留原始参数及变量模板。

### 6.2 缺少常用的动作管理操作

| 功能 | 当前状态 | 建议优先级 |
|---|---|---|
| 添加动作 | 已支持 | 保留 |
| 编辑动作 | 已支持 | 保留 |
| 删除动作 | 已支持 | 保留 |
| 拖动排序 | 已支持 | 保留 |
| 上移、下移 | 已支持 | 保留 |
| 复制动作 | 未支持 | 高 |
| 插入动作到指定位置 | 未支持 | 高 |
| 临时禁用动作 | 未支持 | 高 |
| 临时禁用事件 | 未支持 | 高 |
| 复制整个事件 | 未支持 | 中 |
| 跨事件复制动作 | 未支持 | 中 |
| 自定义动作名称 | 未支持 | 中 |
| 查看动作 JSON | 未支持单条查看 | 中 |
| 撤销、恢复 | 未支持事件级操作 | 中 |

编辑复杂的事件表时，用户可以通过临时禁用动作保留其配置，方便后续恢复。

### 6.3 缺少动作唯一标识

当前动作[依赖数组索引进行定位](../src/customRenderers/EventAction/RulePanel.tsx)，列表渲染使用 `key={index}`。随着复制、排序和依赖管理功能增加，数组索引很难继续承担动作身份管理职责。

建议增加可选的 `actionId`。

```json
{
  "actionId": "action_sales_001",
  "actionType": "setValue",
  "componentId": "sales"
}
```

保留旧动作没有 ID 时的兼容处理。动作唯一标识可用于以下场景。

- React 列表稳定渲染。
- 动作编辑定位。
- 动作依赖分析。
- 配置校验错误定位。
- 动作复制与排序。

## 七、性能与内存管理分析

### 7.1 每次渲染都重新构建动作目录

[EventAction/index.tsx](../src/customRenderers/EventAction/index.tsx)中，每次渲染都会执行以下代码。

```typescript
catalog = new ActionCatalog(
  {
    events,
    components,
    actions,
    includeDefaultActions
  },
  jsonStore.options
);
```

构建过程中包含遍历事件列表、合并默认动作、合并共享动作、合并字段动作、校验参数定义、遍历目标组件能力、创建 Map 和 Set。

即使仅修改一条已经配置好的动作，目录也可能重新构建。建议根据目录数据的实际变化情况复用 `ActionCatalog`，并确保可观察数据发生有效修改时能够正确失效。

### 7.2 目标组件查找存在重复遍历

当前每条动作都会在 [RulePanel.tsx](../src/customRenderers/EventAction/RulePanel.tsx)进行以下查找。

```typescript
catalog.components.find(
  item => item.id === action.componentId
);
```

| 目标组件数量 | 动作数量 | 最坏情况查找次数 |
|---:|---:|---:|
| 100 | 10 | 1,000 |
| 500 | 50 | 25,000 |
| 1,000 | 100 | 100,000 |

其中，500 个目标组件、50 条动作全部指向最后一个目标时，独立渲染样例实际测得 25,000 次组件 ID 读取。其他两行按相同最坏情况推算。

建议在 `ActionCatalog` 内部维护索引。

```typescript
readonly componentMap =
  new Map<string, EventComponent>();
```

通过以下方式直接获取组件。

```typescript
catalog.componentMap.get(action.componentId);
```

已有证据能够确认重复计算的存在，实际页面卡顿程度仍需要结合真实业务规模进行性能采样。

### 7.3 使用完整 JSON 序列化作为 React key

当前存在两处相关实现。

[事件面板的规则标识](../src/customRenderers/EventAction/index.tsx)包含整个事件规则。

```tsx
key={JSON.stringify([
  keyRoute,
  name,
  schema.readOnly,
  rule
])}
```

[动作弹窗的标识](../src/customRenderers/EventAction/RulePanel.tsx)包含全部动作定义。

```tsx
key={JSON.stringify(
  Array.from(catalog.actions.values())
)}
```

主要影响如下。

- 每次渲染产生额外的序列化开销。
- 规则变化时重新挂载整个事件区域。
- 可能丢失折叠状态。
- 可能清空未保存的弹窗草稿。

建议使用稳定的事件身份和动作身份，单独处理受控数据替换、只读权限变化及配置结构变化。

### 7.4 缓存与内存使用

| 风险 | 当前情况 |
|---|---|
| 表达式编译缓存 | [已限制最多 256 条](../src/utils/expression.ts) |
| 编辑器共享缓存 | 动态文档标识持续增加时可能产生缓存膨胀 |

尚未进行多轮浏览器堆快照与对象保留链分析，无法据此判断长期编辑时的内存增长。

## 八、建议的后续架构调整

建议保留现有类组件结构，按照配置面板、数据模型、动作定义与配置类型进一步拆分。

```text
customRenderers/EventAction/
├── index.tsx
├── index.scss
├── lazy.ts
│
├── components/
│   ├── EventList.tsx
│   ├── EventSettings.tsx
│   ├── ActionList.tsx
│   ├── ActionItem.tsx
│   ├── ActionDialog.tsx
│   ├── ActionTree.tsx
│   ├── ActionArgsForm.tsx
│   ├── ActionAdvanced.tsx
│   ├── ComponentSelector.tsx
│   └── ValueInput.tsx
│
├── models/
│   ├── ActionCatalog.ts
│   ├── ActionDraft.ts
│   ├── EventConfigValidator.ts
│   ├── ActionDependency.ts
│   └── EventVariableManager.ts
│
├── definitions/
│   ├── component.ts
│   ├── page.ts
│   ├── dialog.ts
│   ├── service.ts
│   └── index.ts
│
└── types/
    ├── event.ts
    ├── action.ts
    └── component.ts
```

这是建议的演进方向，可以在实际增加对应能力时逐步拆分，避免一次性引入大量空模块。

### 核心设计原则

1. **配置数据可序列化**。`cmpEvent.onEvent` 中只保存业务事件、动作和参数。
2. **动作定义数据驱动**。新增业务动作尽量通过配置完成。
3. **复用现有配置类型**。动作参数表单利用 JSONEditor 已有的渲染能力。
4. **业务组件与配置字段隔离**。候选目标来自业务组件目录，配置字段路径只用于写回 JSON。
5. **保证历史配置兼容**。新增协议字段尽量采用可选属性，现有事件数据继续有效。

## 九、建议的完善优先级

### 第一阶段　数据可靠性与编辑一致性

建议优先处理这一阶段。

| 编号 | 完善内容 | 优先级 |
|---|---|---|
| 01 | 修复数组增删导致的事件缓存错误覆盖 | P1 |
| 02 | 修复只读配置恢复缓存时的意外写回 | P1 |
| 03 | 修复目录变化导致动作草稿丢失 | P2 |
| 04 | 修复空字符串、布尔表达式等参数转换问题 | P2 |
| 05 | 建立完整的事件数据校验机制 | P2 |
| 06 | 统一公式输入与提交校验的占位符识别规则 | P2 |
| 07 | 增加上述场景的回归测试 | P2 |

### 第二阶段　动作配置能力增强

| 编号 | 完善内容 | 建议优先级 |
|---|---|---|
| 08 | 支持 `argsSchema` 配置动作参数 | 高 |
| 09 | 支持业务组件专属动作定义 | 高 |
| 10 | 支持动作返回值结构描述 | 高 |
| 11 | 根据组件能力判断动作可用性 | 高 |
| 12 | 支持动作唯一标识 | 高 |
| 13 | 支持动作依赖检查与变量冲突检查 | 高 |
| 14 | 支持动作复制、插入和禁用 | 高 |
| 15 | 支持可视化动作目录管理 | 中 |
| 16 | 支持树形业务组件选择 | 中 |

### 第三阶段　配置检查与编辑体验

| 编号 | 完善内容 | 建议优先级 |
|---|---|---|
| 17 | 支持导入配置时定位错误 | 高 |
| 18 | 支持公式试算的示例数据 | 中 |
| 19 | 增强动作摘要和单条 JSON 预览 | 中 |
| 20 | 优化动作目录构建和组件索引 | 中 |
| 21 | 支持复杂条件分支及组合动作的配置 | 中 |

## 十、本次验证结果

下表记录评审时已经执行的检查、复现场景及未覆盖项。仓库中的常规测试见 [event-action.cjs](../../../tests/event-action.cjs)、[consumer-event-action.js](../../../tests/consumer-event-action.js)、[field-store.cjs](../../../tests/field-store.cjs) 和 [conversion.cjs](../../../tests/conversion.cjs)。部分边界场景使用独立样例或临时浏览器用例验证，建议纳入后续回归测试。

| 验证内容 | 结果 |
|---|---|
| `npm test` | 通过 |
| `npm run typecheck` | 通过 |
| `git diff --check` | 通过 |
| 数组删除后的事件配置恢复 | 复现错误覆盖 |
| 只读模式缓存恢复 | 复现意外写回 |
| 动态更新动作目录 | 复现草稿丢失 |
| 空字符串参数重新编辑 | 复现校验失败 |
| 布尔表达式重新保存 | 复现参数类型丢失 |
| 非法事件配置渲染 | 复现渲染异常 |
| 大量目标组件查找 | 确认存在重复遍历 |
| 浏览器多轮内存快照 | 未执行 |

评审检查项包括公共契约、数据兼容、草稿生命周期及 React 重复渲染。

## 十一、最终建议

结合这个事件配置类型的实际用途，后续最值得重点完善的是以下四项能力。

1. **保证事件配置数据可靠**，解决缓存、只读、草稿和参数转换问题。
2. **实现 Schema 驱动的动作参数表单**，充分利用现有 JSONEditor 的配置能力，降低业务动作扩展成本。
3. **建立组件能力与事件变量描述机制**，支持组件专属动作、动作返回结果和依赖关系检查。
4. **完善配置校验与提示**，在编辑、排序和导入时提示失效引用与配置错误。

其中，**Schema 驱动的动作参数配置是最重要的架构增强方向**。它能让图表、表格、地图、筛选器等业务组件通过补充动作定义和参数描述扩展配置面板。
