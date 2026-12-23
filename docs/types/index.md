# 配置类型参考

从下表选一个场景，进入分类页查看示例。也可以在本页按类型名搜索，例如 `slider`。默认设计器提供 35 种配置类型，项目里实际可用的类型可用 [`schemaRegistry.getAllTypes()`](../guide/schema-editor.md#查询与扩展配置类型) 查询。

| 我想让用户做什么 | 查看示例 | 常见结果 |
| --- | --- | --- |
| 写标题、排版、编辑源码 | [文本与内容](./content.md) | 文本、HTML 或解析后的 JSON 值 |
| 调整数值、评分、勾选指标 | [开关、数字与选择](./selection.md) | 布尔值、数字、选项值、整行对象或数组 |
| 选择日期、时刻或起止范围 | [日期与时间](./dates.md) | 时间字符串或两个端点 |
| 编辑分组或增删系列 | [对象与数组](./structure.md) | 分组对象或一组数据 |
| 设置取数请求 | [数据源配置](./data-source.md) | 请求配置对象 |
| 上传封面、填写公式 | [功能配置](./features.md) | 图片地址或表达式字符串 |
| 配置组件之间的联动 | [事件](./events.md) | `cmpEvent.onEvent` 中的事件与有序动作 |
| 调整颜色、间距、对齐和背景 | [尺寸与样式](./style.md) | CSS 值、样式对象或图表参数 |

**运行任一示例**

1. 按[安装说明](../guide/quick-start.md#安装)准备 React 项目。复制某个控件下标有「示例 Schema」的整段 JSON，保存为 `schema.json`。
2. 在同一目录创建 `ConfigPanel.jsx`，粘贴下面的代码，在应用里渲染 `<ConfigPanel />`。
3. 操作控件，查看下方的 JSON。以[数值滑块](#数值滑块-slider)为例，拖动「透明度」到六成，`opacity` 应变为 `0.6`。更换 `schema.json` 后刷新页面，重新载入默认值。

```jsx
import React, { useState } from 'react'
import JSONEditor from '@wibetter/json-editor'
import { schema2json } from '@wibetter/json-utils'
import '@wibetter/json-editor/lib/index.css'
import schemaData from './schema.json'

export default function ConfigPanel() {
  const [data, setData] = useState(() => schema2json(schemaData))
  return (
    <>
      <JSONEditor schemaData={schemaData} jsonData={data}
        options={{ cache: false }} onChange={setData} />
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </>
  )
}
```

**加到已有组件时**，只需把对应字段复制到目标分组的 `properties`，把字段 key 加入同层 `propertyOrder`。例如将 `opacity` 放入 `style` 分组，读取路径就变为 `jsonData.style.opacity`。需要联动画布和保存数据时，参见[指标卡接入示例](../guide/quick-start.md)。

<!-- #region text -->

## 文本与链接

在设计器的类型列表里，标题选「字符串/单行文本」，备注说明选「多行文本」，跳转地址选「URL数值」。三种控件都保存字符串。

### 单行文本 `input`

给指标命名时，既可以选常用词，也可以自己输入。例子里选择「订单量」，`metricName` 会变成 `"订单量"`。直接输入「退款笔数」也可以保存。

用 `placeholder` 设置空白提示。`autoComplete: true` 配合 `options` 提供候选词，输入时就更新值。去掉自动补全后，按回车或移开焦点提交。要限制为预设值，请用[下拉选择](./selection.md#下拉选择-select)。

![单行文本的渲染效果](/images/configuration-types/input.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "metricName": {
      "type": "input",
      "title": "指标名",
      "placeholder": "输入或选择指标名",
      "autoComplete": true,
      "options": [{"value": "成交额"}, {"value": "订单量"}],
      "default": "成交额"
    }
  },
  "propertyOrder": ["metricName"]
}
```

**下拉列表太窄时**，先检查外层是否使用 Flex 布局。可以给包裹 `JSONEditor` 的容器加上 `className="metric-name-example"`，再用下面的样式让输入框占满可用宽度。

```css
.metric-name-example .ant-select-auto-complete {
  width: 100%;
}
```

### 多行文本 `textarea`

给指标补充多行说明。把第二行改成「每日更新」，移开焦点后，`summary` 为 `"统计已支付订单\n每日更新"`。换行保存在同一个字符串里。要在网页上保留换行，可给展示文字的元素设置 `white-space: pre-wrap`。

![多行文本的渲染效果](/images/configuration-types/textarea.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "summary": {"type": "textarea", "title": "指标说明", "default": "统计已支付订单\n每小时更新"}
  },
  "propertyOrder": ["summary"]
}
```

### 链接地址 `url`

填写卡片点击后要打开的详情页地址。输入 `https://example.org/reports/sales`，按回车或移开焦点，`detailsUrl` 就是这个地址字符串。组件可以用 `<a href={props.detailsUrl}>查看详情</a>` 渲染入口。

![链接地址的渲染效果](/images/configuration-types/url.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "detailsUrl": {"type": "url", "title": "详情页地址", "placeholder": "https://example.org/reports/sales"}
  },
  "propertyOrder": ["detailsUrl"]
}
```

<!-- #endregion text -->

<!-- #region editors -->

## 富文本与源码

在设计器里，带排版工具的编辑器叫「富文本内容」。需要直接编写源码时，按内容选择「html内容」「code内容」或「json内容」。前两者保存字符串，JSON 编辑器提交解析后的值。

### 富文本 `text-editor`

写带排版的公告时，选中「支付时间」并点击加粗，检查 `richText` 中的 HTML 标记。初始内容和编辑结果都是 HTML 字符串，工具栏也能设置段落和列表。

展示时可沿用 `text-editor-box` 容器样式。应用在渲染 HTML 前应按自身规则处理不可信内容。只需要换行时，用[多行文本](#多行文本-textarea)更简单。

![富文本的渲染效果](/images/configuration-types/text-editor.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "richText": {"type": "text-editor", "title": "说明内容", "default": "<p>指标按支付时间统计。</p>"}
  },
  "propertyOrder": ["richText"]
}
```

### HTML 源码 `htmlarea`

要直接维护空状态模板，可在源码框里把「暂无数据」改成「本月暂无订单」。`emptyTemplate` 保存完整的 `"<p>本月暂无订单</p>"`。如果希望用户通过工具栏设置排版，选[富文本](#富文本-text-editor)。

![HTML 源码的渲染效果](/images/configuration-types/htmlarea.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "emptyTemplate": {"type": "htmlarea", "title": "空状态模板", "default": "<p>暂无数据</p>"}
  },
  "propertyOrder": ["emptyTemplate"]
}
```

### JavaScript 源码 `codearea`

用于维护 JavaScript 源码，例如下面的标题格式化函数。编辑器使用 Acorn 检查脚本语法，编辑和保存时都不会执行代码。若业务组件会执行保存的源码，请仅向可信的代码作者开放此字段。

每次编辑后，语法通过的源码会原样写入 `jsonData.formatTitle`，清空时写入空字符串。语法错误时，编辑器显示出错的行和列，草稿留在编辑框中，业务组件仍可读取上一次保存的值。修正后自动保存。

配置计算规则时使用[公式](./features.md#公式-input-formula)，配置组件联动时使用[事件配置](./events.md#事件配置-event-action)中的预定义动作。

![JavaScript 源码的渲染效果](/images/configuration-types/codearea.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "formatTitle": {
      "type": "codearea",
      "title": "标题格式化函数",
      "default": "function formatTitle(name) { return name.trim() }"
    }
  },
  "propertyOrder": ["formatTitle"]
}
```

### JSON 源码 `json`

给组件增加结构可变的参数。把 `{"limit":20}` 改成 `{"limit":50}`，停止输入约 250 毫秒或移开焦点，组件就能直接读取 `extraParams.limit` 得到数字 `50`。

漏写右括号时，编辑器保留草稿并提示错误，已提交的值保持不变。字段固定并且要分别显示标签时，使用[对象](./structure.md#对象-object)。

![JSON 源码的渲染效果](/images/configuration-types/json.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "extraParams": {
      "type": "json",
      "title": "额外参数",
      "default": {"limit": 20}
    }
  },
  "propertyOrder": ["extraParams"]
}
```

<!-- #endregion editors -->

<!-- #region numbers -->

## 开关、数值与评分

在设计器里，二选一的状态用「Boolean/开关」。精确填写阈值用「Number数值」，拖动调节用「数值滑块」，点星星用「评分」。后三种都保存数字。

### 开关 `boolean`

「显示单位」初始为开启。点击关闭后，`showUnit` 变成布尔值 `false`。`default` 也要用不带引号的 `true` 或 `false`。

还想同时隐藏「单位文本」输入框，可以在单位字段加上 `"onShow": "showUnit"`。完整操作见[控制属性显隐](../guide/linkage.md#用-onshow-控制属性显隐)。

![开关的渲染效果](/images/configuration-types/boolean.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "showUnit": {"type": "boolean", "title": "显示单位", "default": true}
  },
  "propertyOrder": ["showUnit"]
}
```

### 数字输入 `number`

告警阈值需要准确到小数时，用数字框。下例初始为 `9.5`，点一次增加按钮，`threshold` 变为数字 `10`。

用 `minimum` 和 `maximum` 设上下界，`step` 设每次增减的量，`precision` 设小数位数。本例每次增加 `0.5`，最多保留两位小数。要允许负数，将 `minimum` 设为负数。

![数字输入的渲染效果](/images/configuration-types/number.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "threshold": {
      "type": "number",
      "title": "告警阈值",
      "default": 9.5,
      "minimum": 0,
      "maximum": 500,
      "step": 0.5,
      "precision": 2
    }
  },
  "propertyOrder": ["threshold"]
}
```

### 数值滑块 `slider`

拖动滑块预览透明度。下例从 `0.5` 开始，每格增加 `0.1`，拖到六成时 `opacity` 写入数字 `0.6`，组件可直接用作 CSS 透明度。

未设置时，范围为 0 到 100，步长为 1。手动设置时让 `maximum` 大于 `minimum`，`step` 大于 0。

![数值滑块的渲染效果](/images/configuration-types/slider.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "opacity": {"type": "slider", "title": "透明度", "minimum": 0, "maximum": 1, "step": 0.1, "default": 0.5}
  },
  "propertyOrder": ["opacity"]
}
```

### 星级评分 `input-rate`

要支持三星半，把 `allowHalf` 设为 `true`，点击第 4 颗星的左半边，`rating` 就是数字 `3.5`。`count` 指定总星数，默认 5 颗。

`tooltips` 用英文逗号分隔每颗星的提示文字。默认允许再次点击当前评分清空，设 `allowClear: false` 可关闭清空操作。

![星级评分的渲染效果](/images/configuration-types/input-rate.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "rating": {
      "type": "input-rate",
      "title": "默认星级",
      "count": 5,
      "allowHalf": true,
      "default": 3.5,
      "tooltips": "差,较差,一般,良好,优秀"
    }
  },
  "propertyOrder": ["rating"]
}
```

<!-- #endregion numbers -->

<!-- #region options -->

## 枚举与层级选择

只需保存选项的 `value` 时，选择「单选」「按钮组单选」「下拉选择/多选」或「多选框」。要对照多列信息并保存整行数据，用「表格选择」。要保留从上级到下级的路径，用「级联选择」。

### 单选框 `radio`

图例一次只能选择一个方向时，把可选项并排展示。点「纵向」，`legendDirection` 由 `"horizontal"` 变为 `"vertical"`。`label` 决定显示的文字，`value` 决定保存的值，`default` 填其中一个 `value`。

![单选框的渲染效果](/images/configuration-types/radio.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "legendDirection": {
      "type": "radio",
      "title": "图例方向",
      "default": "horizontal",
      "options": [{"label": "横向", "value": "horizontal"}, {"label": "纵向", "value": "vertical"}]
    }
  },
  "propertyOrder": ["legendDirection"]
}
```

### 按钮组单选 `button-group-select`

用按钮切换「普通」和「紧凑」两种布局。点「紧凑」后，`layoutMode` 变为 `"compact"`。和[单选框](#单选框-radio)一样，每次只保存一个 `value`。本例设置 `vertical: true` 让两个按钮上下排列。

![按钮组单选的渲染效果](/images/configuration-types/button-group-select.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "layoutMode": {
      "type": "button-group-select",
      "title": "排列方式",
      "vertical": true,
      "default": "normal",
      "options": [{"label": "普通", "value": "normal"}, {"label": "紧凑", "value": "compact"}]
    }
  },
  "propertyOrder": ["layoutMode"]
}
```

### 下拉选择 `select`

指标多时可用下拉框搜索。例子默认已选「成交额」，再选「订单量」后，`visibleMetrics` 为 `["revenue","orders"]`。

| 要保存的内容 | 怎么设置 |
| --- | --- |
| 一个值 | 默认单选，`default` 也填单个 `value` |
| 多个值 | 打开 `multiple`，`default` 改用数组 |
| 同时保存文字和值 | 打开 `withLabel`，单项形如 `{"value":"revenue","label":"成交额"}`，多选返回这类对象组成的数组 |

搜索和清空默认开启。需要关闭时设置 `showSearch: false` 或 `allowClear: false`。

![下拉选择的渲染效果](/images/configuration-types/select.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "visibleMetrics": {
      "type": "select",
      "title": "可见指标",
      "multiple": true,
      "default": ["revenue"],
      "options": [{"label": "成交额", "value": "revenue"}, {"label": "订单量", "value": "orders"}]
    }
  },
  "propertyOrder": ["visibleMetrics"]
}
```

### 表格选择 `input-table`

选指标时想同时看到名称、字段名和单位，可以用表格。`columns` 指定展示哪些列，`options` 提供完整候选行。选中后会把**整行对象**交给组件，连同未展示的属性一起保存。

只选一个字段看[单选示例](#单选一个-api-字段)，需要多个指标看[多选示例](#多选图表指标)。通过设计器填写这些参数，可参见[配置表格选择](../guide/schema-editor.md#配置表格选择)。

#### 单选一个 API 字段

1. 打开「API 字段」，默认选中 `name` 这一行，输入框显示它的 `label`「文本」。
2. 点击第一行「数字」，弹层自动收起，`jsonData.field` 变成 `{"key":"value","value":123,"label":"数字"}`。
3. 表格虽然只展示两列，组件仍可用 `field.value` 读取第三个属性，得到数字 `123`。

<img src="/images/configuration-types/input-table.png" width="486" alt="API 字段的下拉表格，当前选中 name，输入框显示文本">

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "field": {
      "type": "input-table",
      "title": "API 字段",
      "columns": [{"name": "key", "label": "API字段"}, {"name": "label", "label": "字段类型"}],
      "options": [
        {"key": "value", "value": 123, "label": "数字"},
        {"key": "name", "value": "name", "label": "文本"}
      ],
      "default": {"key": "name", "value": "name", "label": "文本"}
    }
  },
  "propertyOrder": ["field"]
}
```

#### 多选图表指标

把 `multiple` 设为 `true`。下面已经选中「成交额」，再点「订单量」，输入框显示「成交额、订单量」。弹层保持展开，再点一次可以取消选中，搜索词会保留。

`jsonData.metrics` 按选择顺序保存完整的行对象。选择两项后用 `metrics.map(row => row.key)` 可以得到 `["revenue","orders"]`。

<img src="/images/configuration-types/input-table-multiple.png" width="486" alt="图表指标按指标、字段名和单位三列展示，成交额和订单量已勾选">

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "metrics": {
      "type": "input-table",
      "title": "图表指标",
      "multiple": true,
      "columns": [
        {"name": "label", "label": "指标"},
        {"name": "key", "label": "字段名"},
        {"name": "unit", "label": "单位"}
      ],
      "options": [
        {"key": "revenue", "label": "成交额", "unit": "元"},
        {"key": "orders", "label": "订单量", "unit": "单"},
        {"key": "visitors", "label": "访客数", "unit": "人"}
      ],
      "default": [{"key": "revenue", "label": "成交额", "unit": "元"}]
    }
  },
  "propertyOrder": ["metrics"]
}
```

#### 表格参数与回显

| 参数 | 用法 |
| --- | --- |
| `columns` | 至少定义一列，数组顺序决定列顺序。`name` 必填，直接读取行对象的同名属性。省略表头 `label` 时显示 `name`。 |
| `options` | 候选行对象数组，省略时为空。缺少有效列、行标识缺失或重复时，控件显示错误并禁止展开。 |
| `multiple`、`default` | 默认单选，`default` 填一个完整对象。开启 `multiple` 后，`default` 填对象数组。未提供数据和默认值时，单选初始值为 `undefined`，多选为 `[]`。 |
| `showSearch` | 默认开启，只搜索展示列，忽略搜索词首尾空格和英文大小写。用 ↑ ↓ 移动焦点，Enter 选择，Esc 收起。 |
| `allowClear` | 默认开启。清空单选写入 `""`，多选写入 `[]`。再次加载时，显式清空的值优先于 `default`。 |
| `placeholder`、`readOnly` | 未选择时默认提示「请选择」。设置 `readOnly: true` 后只能查看已选内容。 |

**表格打不开或回显不符合预期时**，依次检查列名、行标识和展示文字。

- `columns[].name` 要能读到行中的同名属性。还要保证所有候选行都有唯一标识。
- 判断是否同一行时，按 `key → value → label` 取第一个非空字符串、有限数字或布尔值。`0`、`"0"` 和 `false` 是三个不同的标识。
- 输入框按 `label → value → key` 显示文字。更新 `options` 后，同一标识显示最新文案，已移除的行仍用原对象回显。更新候选项本身不会改写已保存的对象。

**接口只返回一个标识时**，请在传入编辑器前用该标识找到完整行。例如数字 `123` 应对应上例的第一行对象。多选按行标识去重并保留首次出现的顺序。

若整个面板只需一个选择器，可以直接把上例中的 `schemaData.properties.metrics` 作为根 Schema。此时 `onChange` 直接返回行数组。根单选同样直接返回所选对象，编辑器不会给候选行追加 `lastUpdateTime`。

### 复选框 `checkboxes`

让用户分别决定是否显示图表标题和图例。初始只勾选「标题」，再勾选「图例」，`chartElements` 变为 `["title","legend"]`。取消「标题」后只剩 `["legend"]`。只选一项时也用数组。

![复选框的渲染效果](/images/configuration-types/checkboxes.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "chartElements": {
      "type": "checkboxes",
      "title": "图表元素",
      "default": ["title"],
      "options": [{"label": "标题", "value": "title"}, {"label": "图例", "value": "legend"}]
    }
  },
  "propertyOrder": ["chartElements"]
}
```

### 级联选择 `cascader`

需要知道指标属于哪个数据域时，把下一级候选项写在 `children` 里。依次选择「销售域」和「成交额」，`metric` 得到完整路径 `["sales","revenue"]`。

开启 `multiple` 后，每条路径都是一个数组。只选上面这一条时，值也要写成 `[["sales","revenue"]]`。

![级联选择的渲染效果](/images/configuration-types/cascader.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "metric": {
      "type": "cascader",
      "title": "绑定指标",
      "default": ["sales", "revenue"],
      "options": [
        {
          "label": "销售域",
          "value": "sales",
          "children": [{"label": "成交额", "value": "revenue"}]
        }
      ]
    }
  },
  "propertyOrder": ["metric"]
}
```

<!-- #endregion options -->

<!-- #region dates -->

## 日期与时间

在设计器中选择「日期」「日期时间」或「时间」，单个时间点会保存为字符串。选择器使用 Day.js，更新宿主数据后会同步回显。无效日期显示为空，清空单值时写回空字符串。开始和结束时间一起编辑时，选「日期范围」，再设置日期或时间格式。

### 日期 `date`

给报表选一个基准日。选择 2026 年 6 月 1 日时，`baselineDate` 保存 `"2026-06-01"`。默认值也按 `YYYY-MM-DD` 填写，月和日都补齐两位。

![日期的渲染效果](/images/configuration-types/date.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "baselineDate": {"type": "date", "title": "报表基准日", "default": "2026-06-01"}
  },
  "propertyOrder": ["baselineDate"]
}
```

### 日期时间 `date-time`

要定位到某次快照，先选日期，再选小时和分钟并确认。例如 2026 年 5 月 31 日下午六点半，`snapshotTime` 为 `"2026-05-31 18:30"`。按 24 小时制填写 `YYYY-MM-DD HH:mm`，日期和时间之间留一个空格。已有的带秒值也可回显，重新选择后按分钟保存。

![日期时间的渲染效果](/images/configuration-types/date-time.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "snapshotTime": {"type": "date-time", "title": "快照时间", "default": "2026-05-31 18:30"}
  },
  "propertyOrder": ["snapshotTime"]
}
```

### 时刻 `time`

只关心每天几点开放时，使用 `time`。下例的 `dailyOpen` 读取初始值 `"09:30"`，也接受带秒值。重新选择后按 `HH:mm:ss` 保存，例如 `"09:30:00"`。与只接收小时和分钟的接口对接时，提交前先统一格式。

![时刻的渲染效果](/images/configuration-types/time.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "dailyOpen": {"type": "time", "title": "每日开放时间", "placeholder": "选择时刻", "default": "09:30"}
  },
  "propertyOrder": ["dailyOpen"]
}
```

### 日期或时间范围 `date-range`

报表有起止时间时，用一个控件同时编辑两个端点。先按下表选 `timeType`，再用 `startKey`、`endKey` 对应业务里的两个键名。默认键名为 `rangeStart` 和 `rangeEnd`。自定义时两个名字必须非空且不同，否则控件无法选择。

![日期或时间范围的渲染效果](/images/configuration-types/date-range.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "hours": {
      "type": "date-range",
      "title": "每日查询时段",
      "timeType": "time",
      "startKey": "opensAt",
      "endKey": "closesAt"
    }
  },
  "propertyOrder": ["hours"]
}
```

选择上午九点到下午五点，`jsonData.hours` 变为 `{"opensAt":"09:00","closesAt":"17:00"}`。清空时两个端点一起写为 `""`，对象内其他属性不变。某个端点没有回显时，检查它是否符合对应格式。

| `timeType` | 端点格式 | 示例 |
| --- | --- | --- |
| `date`（默认） | `YYYY-MM-DD` | `"2026-06-01"` |
| `date-time` | `YYYY-MM-DD HH:mm` | `"2026-06-01 09:00"` |
| `time` | `HH:mm` | `"09:00"` |

**需要把两个值直接写到上一级？** 在对象分组 `schedule` 下增加这个控件，将它命名为 `hoursPanel`，在高级设置里开启「写入同层字段」`bindToParent: true`。组件就能直接读 `schedule.opensAt` 和 `schedule.closesAt`。这种写法要求控件的直接父级是对象。

<!-- #endregion dates -->

<!-- #region structure -->

## 对象与数组

对象用于属性分组，数组用于配置结构相同、数量可变的列或系列。

### 对象 `object`

把「指标标题」和「单位」放进一个「指标内容」分组。选择 `object` 后，在 `properties` 中声明子字段，`propertyOrder` 按要展示的顺序列出它们的 key。填入「成交额」和「元」，就能分别从 `content.title` 和 `content.unit` 取值。

![对象的渲染效果](/images/configuration-types/object.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "content": {
      "type": "object",
      "title": "指标内容",
      "properties": {
        "title": {"type": "input", "title": "指标标题"},
        "unit": {"type": "input", "title": "单位"}
      },
      "propertyOrder": ["title", "unit"]
    }
  },
  "propertyOrder": ["content"]
}
```

填好后 `jsonData.content` 为 `{"title":"成交额","unit":"元"}`。希望直接展示两个输入框时，设 `wrapWithPanel: false`。对象默认不分页，字段较多时开启 `enablePagination`，再用 `pageSize` 指定每页的字段数。

### 数组 `array`

让用户自行添加图表系列。先在 `items` 里定义一个系列的名称和线宽。新增一行会复用同一份定义，各行的值相互独立。下例第一个系列的线宽可从 `series[0].lineWidth` 读取。

![数组的渲染效果](/images/configuration-types/array.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "series": {
      "type": "array",
      "title": "图表系列",
      "items": {
        "type": "object",
        "title": "系列定义",
        "properties": {
          "name": {"type": "input", "title": "系列名称", "default": ""},
          "lineWidth": {"type": "number", "title": "线宽", "default": 2}
        },
        "propertyOrder": ["name", "lineWidth"]
      },
      "minimum-child": 1,
      "maximum-child": 10,
      "enablePagination": true,
      "pageSize": 5
    }
  },
  "propertyOrder": ["series"]
}
```

**试着新增一行。** 第一行填「成交额」，再添加「目标值」并将第二行线宽改为 `3`。此时 `jsonData.series` 为 `[{"name":"成交额","lineWidth":2},{"name":"目标值","lineWidth":3}]`。

- 首次初始化时，未提供数据和默认值会生成一个示例项。想从空列表开始，可在 `jsonData` 传 `{"series":[]}`。
- `minimum-child` 和 `maximum-child` 限制删除和新增操作。上例允许 1 至 10 行，每页 5 行，设 `enablePagination: false` 可关闭分页。

### 面板摘要和行操作

`title` 是卡片外的字段标题，宽屏显示在左侧，窄屏显示在上方。`titleStyle`、`showKey` 和 `description` 分别控制标题样式、字段名和说明。卡片内默认显示 `{} 对象配置` 或 `[] 数组配置`，可用 `boxTitle` 自定义文字。点击卡片内的标题、箭头或折叠摘要可展开或收起面板。`showCodeViewBtn` 控制源码按钮。

| 配置位置 | 示例 | 显示效果 |
| --- | --- | --- |
| 对象 `content` | `summaryFields: ['title', 'unit']` | 收起后按指定顺序显示指标标题和单位。默认取前两个有值的简短字段。 |
| 数组 `series` | `summaryFields: ['name', 'lineWidth']` | 每行显示系列名和线宽。默认优先显示 `name`、`title` 或 `label`，基础值数组直接显示值。 |
| 数组 `series` | `summaryField: 'lineWidth'` | 整个数组收起时按原顺序提取每行的线宽，保留零值和重复值。未配置时取各行预览的首项。 |

摘要只读取直接子字段，跳过隐藏字段、动态类型和源码类内容。敏感字段可设置 `sensitive: true`。设置 `summaryFields: false` 可关闭预览，数组也可单独设置 `summaryField: false` 关闭整组折叠摘要。

对象字段由 Schema 固定。可编辑数组提供「＋ 新增」，点击行标题可就地展开。行末「…」菜单提供复制、上移、下移和删除。新增行放在末尾，副本插在原行下方，两种操作都会自动翻页并定位到新行。删除需确认，可以撤销最近一次删除，恢复会再触发一次 `onChange`。切换源码或替换整个数组后撤销入口失效。

拖动行首手柄可在当前页排序。需要跨页时，使用菜单或聚焦行标题后按 <kbd>Alt</kbd> + <kbd>↑</kbd> / <kbd>↓</kbd>。聚焦拖动手柄时可直接按方向键。只读数组保留展开和查看功能。

<!-- #endregion structure -->

## 数据源配置

### 接口配置 `api`

<!-- #region api -->

在设计器中新增 `metricsApi` 字段，选择「API 配置」，标题填「指标查询接口」。`metricsApi` 会保存地址、方法和参数等设置，应用读取这个对象发起请求。下面先配置字段，再试填一次请求。

![接口配置的渲染效果](/images/configuration-types/api.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "metricsApi": {"type": "api", "title": "指标查询接口"}
  },
  "propertyOrder": ["metricsApi"]
}
```

**试填一份请求**

1. 点「指标查询接口」右侧的齿轮。在「接口设置」选择 GET，接口地址填 `/api/metrics`，数据格式选择 JSON。
2. 打开「是否设置缓存」，时间填 `3000`，单位是毫秒。
3. 在「HTTP配置」增加请求头，键填 `Accept`，值填 `application/json`。再增加请求参数，键填 `page`，值填 `1`。
4. 点「确定」，对照下面的 `jsonData.metricsApi`。

```json
{
  "url": "/api/metrics",
  "method": "get",
  "dataType": "json",
  "headers": { "Accept": "application/json" },
  "data": { "page": 1 },
  "cache": 3000
}
```

| 检查哪里 | 写入规则 |
| --- | --- |
| `method` 和 `dataType` | GET、POST、PUT、PATCH、DELETE 保存为小写。JSON、FormData、Form 分别保存为 `json`、`form-data`、`form` |
| `headers` 和 `data` | 请求头按文本保存。请求参数逐个尝试按 JSON 解析，`1` 会变成数字，`true` 会变成布尔值，普通文本原样保留。空的请求头或参数对象会被省略 |
| `cache` | 开启缓存时写入毫秒数，默认 `3000`。关闭后省略此项 |

如果改完地址后图表没刷新，先检查应用是否收到新的 `metricsApi`，再检查取数逻辑有没有使用它。

<!-- #endregion api -->

## 功能配置

### 图片上传 `input-image`

<!-- #region input-image -->

让用户从本地选择卡片封面。先把 `uploadAction` 换成真实上传地址，再选一张 JPG 或 PNG 文件。控件默认用 POST 发送文件，表单里的文件字段名是 `file`。

![图片上传的渲染效果](/images/configuration-types/input-image.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "cover": {
      "type": "input-image",
      "title": "卡片封面",
      "uploadAction": "/api/images",
      "accept": ".jpg,.png"
    }
  },
  "propertyOrder": ["cover"]
}
```

**检查上传响应。** 接口成功后返回 `{"url":"/uploads/poster.png"}`，`jsonData.cover` 会写入 `"/uploads/poster.png"`。移除图片写入 `""`。如果上传成功却没有拿到地址，先检查响应的顶层是否有非空的 `url`。只有 `data.url` 时控件读不到地址。

| 设置 | 当前字段 | 编辑器公共设置 | 未指定时 |
| --- | --- | --- | --- |
| 上传地址 | `uploadAction` | `options.uploadAction` | 由应用提供 |
| 请求方法 | `uploadMethod` | `options.uploadMethod` | `POST` |
| 文件选择范围 | `accept` | `options.uploadAccept` | `.jpeg,.jpg,.png` |

字段配置优先。多个字段共用接口时，把地址放在编辑器的 `options` 里。只想粘贴现成的图片地址，可用[链接地址](./content.md#链接地址-url)。

<!-- #endregion input-image -->

### 公式 `input-formula`

<!-- #region input-formula -->

选择「公式编辑器」，用线上和门店两笔成交额试一次汇总。点击「汇总公式」旁的 ƒ，在「展开试算」里点「运行」。默认的 `8 + 7` 得到 `15`。点击「确认」会检查语法并把公式原文 `"web + store"` 写入 `totalFormula`。

组件要显示金额时，可用 `evalExpression(data.totalFormula, data)` 计算。完整导入和调用方式见[保存和计算业务公式](../guide/linkage.md#将业务公式作为配置保存)。

![公式编辑器列出同组两个数值字段，使用 8 和 7 试算得到 15](/images/configuration-types/input-formula.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "web": {"type": "number", "title": "线上成交额", "default": 8},
    "store": {"type": "number", "title": "门店成交额", "default": 7},
    "totalFormula": {
      "type": "input-formula",
      "title": "汇总公式",
      "default": "web + store"
    }
  },
  "propertyOrder": ["web", "store", "totalFormula"]
}
```

默认的变量列表按同层顺序展示「线上成交额」和「门店成交额」，点击变量会插入它的 key。在数组里，试算使用当前行。要加入表单外的变量，在字段上配置 `variables`，或用 `options.formulaVariables` [共用变量目录](../guide/linkage.md#自定义公式变量目录)。非必填公式清空后保存 `""`，重新打开时仍为空。

<!-- #endregion input-formula -->

## 事件

### 事件配置 `event-action`

<!-- #region event-action -->

在「事件 → 事件配置」中，为每个业务事件安排一组有顺序的动作。下例为「点击地区」配置了「更新组件数据」和「高亮销售卡片」。选择「添加事件 → 初始化」可以再建一条规则。

点击动作行编辑，点事件旁的加号追加动作，拖动手柄或用上下箭头调整顺序。齿轮可以设置事件防抖与埋点。

![为销售卡片配置包含地区和成交额的参数模板](/images/configuration-types/event-action.png)

**用 `schemaData` 定义字段**

```json
{
  "type": "object",
  "propertyOrder": ["cmpEvent"],
  "properties": {
    "cmpEvent": {
      "type": "object",
      "title": "事件",
      "propertyOrder": ["onEvent"],
      "properties": {
        "onEvent": {
          "type": "event-action",
          "title": "事件配置"
        }
      }
    }
  }
}
```

**用 `options` 提供可选项**

SchemaEditor 负责定义字段和「使用默认动作」开关。各编辑器可以复用同一份 Schema，分别通过 JSONEditor 的 `options` 设置事件、上下文变量、目标组件和组件特性动作。可选事件只有添加后才会出现在规则列表里。

```js
const options = {
  events: [
    {
      eventName: 'click',
      eventLabel: '点击地区',
      variables: [
        { label: '地区', value: 'event.data.region' },
        { label: '成交额', value: 'event.data.total' }
      ]
    },
    { eventName: 'init', eventLabel: '初始化' }
  ],
  variables: [{ label: '当前用户', value: 'context.user.name' }],
  components: [{ id: 'sales', label: '销售卡片', actions: ['highlight'] }],
  cmpActions: [{
    type: 'highlight',
    label: '高亮销售卡片',
    target: true,
    fields: [{ name: 'active', label: '开启高亮', type: 'boolean', default: true }]
  }]
}
```

**用 `jsonData` 回显已配置的规则**

将下面的 `jsonData` 与前面的 `schemaData`、`options` 一起传入编辑器。事件表按字段路径存放在 `cmpEvent.onEvent`，其中的 `click` 对应事件目录中的「点击地区」。

```jsx
const jsonData = {
  cmpEvent: {
    onEvent: {
      click: {
        actions: [
          {
            actionType: 'setValue',
            componentId: 'sales',
            args: { value: '${event.data.region} · 成交额 ${event.data.total} 万元' }
          },
          { actionType: 'highlight', componentId: 'sales', args: { active: true } }
        ]
      }
    }
  }
}

const editor = (
  <JSONEditor
    schemaData={schemaData}
    options={options}
    jsonData={jsonData}
    onChange={nextData => console.log(nextData.cmpEvent.onEvent)}
  />
)
```

点击确认后，在源码视图查看 `jsonData.cmpEvent.onEvent.click.actions`。候选目录不会写入数据。删除最后一个事件后，`onChange` 返回的 `cmpEvent.onEvent` 为 `{}`。要从空面板开始，可省略这个字段或传入空对象。

在动作参数或执行条件的公式编辑器中，`options.variables` 对所有事件可见，`events[].variables` 只对当前事件可见。两者均采用公式变量树，`value` 使用完整路径。前面动作的输出变量仍可在后续动作中引用。

**选择目标组件**

所有组件默认支持更新组件数据、刷新组件、显示组件、隐藏组件、启用组件、禁用组件、重置组件和提交表单。这八个动作无需写入 `components[].actions`。上例只声明了扩展动作 `highlight`，仍可选择销售卡片作为「更新组件数据」的目标。

**扩展动作**

上例通过 `options.cmpActions` 补充了 `highlight`。点击「点击地区」下的第二条动作可以修改目标和高亮开关。要给「初始化」添加同一动作，点击该事件旁的加号，选择「组件特性动作 → 高亮销售卡片」。实例只读取 `options.cmpActions` 作为组件特性动作目录。空数组表示不添加组件特性动作。

要让同一入口下的所有编辑器共用一个动作，在应用初始化时注册动作描述。下面的动作在「自定义动作」组中显示。

```js
import { registerEventAction } from '@wibetter/json-editor'

const removeNotice = registerEventAction({
  type: 'notify',
  label: '发送通知',
  fields: [{ name: 'message', label: '通知内容', required: true }]
})

// 功能卸载时可调用 removeNotice() 撤销注册
```

也可以调用 `JSONEditor.registerEventAction`。按需加载时请从同一个 `@wibetter/json-editor/esm/basic.mjs` 入口导入编辑器与注册方法。重复注册同一类型会报错。撤销注册后，已保存的规则仍然保留。

事件配置只写回当前字段。目标组件从业务组件目录选择，其他配置字段不参与联动。更多示例见[组件事件与动作配置方案](../advanced/component-events.md)。

<!-- #endregion event-action -->

<!-- #region style -->

## 尺寸与样式

将这些字段放在组件的外观分组。先对照组件已有的样式协议选择控件，再决定将整个字段传入组件，还是把其中的属性映射到 CSS。

### 颜色 `color`

独立颜色字段在下拉框中同时显示色块和当前 CSS 颜色值。点击色块、文字或箭头，或聚焦后按回车打开取色面板。清除后显示「请选择颜色」。字体、边框、背景和阴影仍使用紧凑色块。

在设计器里选择「颜色数值」，让按钮跟随[主题品牌色](../guide/theme.md)。点击「按钮颜色」下拉框，在「主题颜色」中选「品牌色 · 主色」。检查 `jsonData.buttonColor`，它保存的是 `"var(--brand-color)"`。更换品牌色时无需逐个改写按钮数据。

在组件的样式对象中设置 `backgroundColor: props.buttonColor` 即可。如果色块已变色，画布上的按钮却没变，请检查按钮所在元素能否访问同一个 `--brand-color`。编辑器的局部主题只影响自身作用域，外部画布使用它所在页面的变量。

<img src="/images/configuration-types/color.png" width="440" alt="按钮颜色选中品牌主色，面板下方显示常用颜色">

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "buttonColor": {"type": "color", "title": "按钮颜色", "default": "var(--brand-color)"}
  },
  "propertyOrder": ["buttonColor"]
}
```

| 操作 | 保存的值与回显 |
| --- | --- |
| 搜索主题颜色 | 按名称、变量名或当前十六进制色值搜索品牌色、中性色和辅助色。选中色块后保存对应的 CSS 变量引用。 |
| 自定义取色 | 若当前值为主题变量，取色器会读取当前实例的实际颜色。调整颜色或透明度后写入具体的 `rgba()` 字符串，例如 `"rgba(24,144,255,0.5)"`。 |
| 手动输入 | 在「自定义颜色」下方的 CSS 颜色输入框按回车或移开焦点，浏览器支持的颜色按原文提交，例如 `#663399` 或 `var(--card-accent)`。无效输入恢复原值，留空表示清除。 |
| 透明或清除 | 「透明」保存 `"transparent"`。「清除颜色」让独立的 `color` 字段写入 `"initial"`。字体、边框、背景和阴影中的取色器只清除对应的颜色，保留其他样式。 |

**复用上次选的颜色。** 「常用颜色」按最近使用顺序最多保留 8 项，主题色仍保留变量引用。点击「编辑」移除记录不会改动字段值。默认在同一会话中按 `editorKey` 隔离记录。本页最小示例设置了 `cache: false`，记录只在这次打开面板期间保留。设 `readOnly: true` 可禁止打开取色面板。

只传 `jsonData` 时，`json2schema` 可将带 `#` 的 3、4、6、8 位十六进制色值、逗号分隔的整数通道 `rgb()` 和 `rgba()`、`transparent` 和 `var(--brand-color)` 等内置颜色引用推断为 `color`。通道列表 `var(--brand-color-rgb)` 和业务自定义变量 `var(--card-accent)` 不会自动识别为颜色，需要时显式声明字段类型。

### 带单位的数值 `quantity`

在设计器里选择「数值单位设置」，给元素间隔加上可切换的单位。在数值框输入 `16` 并选择 `px`，`gap` 为 `"16px"`。再选 `rem` 会得到 `"16rem"`。切换单位保留原数字，需要换算时一起调整数值。

设计器会自动创建两个子字段。手写 Schema 时注意 `properties.unit` 定义数值，`properties.quantity` 定义单位，其 `options` 决定可选单位。

![带单位的数值的渲染效果](/images/configuration-types/quantity.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "gap": {
      "type": "quantity",
      "title": "间隔",
      "properties": {
        "unit": {"type": "number", "title": "数值", "default": 16},
        "quantity": {
          "type": "select",
          "title": "单位",
          "default": "px",
          "options": [{"label": "px", "value": "px"}, {"label": "rem", "value": "rem"}]
        }
      },
      "propertyOrder": ["unit", "quantity"]
    }
  },
  "propertyOrder": ["gap"]
}
```

### 内外边距 `padding-margin`

在设计器里选择「边距设置」，同时调整卡片内外的留白。内边距控制内容到边框的距离，外边距控制卡片和周围元素的间隔。可以联动四边，也可以按上、右、下、左分别设置。

手写时保留 `margin`、`padding` 和 `quantity` 三项，在 `properties.quantity.default` 指定单位。这个例子使用 `px`。

![内外边距的渲染效果](/images/configuration-types/padding-margin.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "paddingMargin": {
      "type": "padding-margin",
      "title": "卡片边距",
      "properties": {
        "margin": {"type": "input", "title": "外边距", "default": "0"},
        "padding": {"type": "input", "title": "内边距", "default": "8px 8px 8px 8px"},
        "quantity": {
          "type": "select",
          "title": "单位",
          "default": "px",
          "options": [{"label": "px", "value": "px"}]
        }
      },
      "propertyOrder": ["margin", "padding", "quantity"]
    }
  },
  "propertyOrder": ["paddingMargin"]
}
```

把外边距四边都调成 `4`，内边距保留 `8`，`jsonData.paddingMargin` 为 `{"margin":"4px 4px 4px 4px","padding":"8px 8px 8px 8px","quantity":"px"}`。组件可以取 `margin` 和 `padding` 传给 `style`。只需要一个带单位的间隔时，选[带单位的数值](#带单位的数值-quantity)。

### 内部对齐 `flex-style`

让卡片里的按钮横向靠右、垂直居中，依次选横向排列、主轴末端和交叉轴居中。检查 `layout` 中的三个属性。要改初始位置或锁定对齐方式，打开设计器里「内部对齐」的高级设置。

![内部对齐的渲染效果](/images/configuration-types/flex-style.png)

| 图标行 | 写入属性 | 可选值 | 内置默认值 |
| --- | --- | --- | --- |
| 排列方向 | `flexDirection` | `row`、`column`、`row-reverse`、`column-reverse` | `row` |
| 主轴对齐 | `justifyContent` | `flex-start`、`center`、`flex-end`、`space-between`、`space-around` | `flex-start` |
| 交叉轴对齐 | `alignItems` | `flex-start`、`center`、`flex-end`、`baseline`、`stretch` | `stretch` |

下例保存到 `layout`。如果方向改为 `column`，主轴就变成纵向，主轴末端会把按钮移到下方。

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "layout": {
      "type": "flex-style",
      "title": "操作区内部对齐",
      "default": {"flexDirection": "row", "justifyContent": "flex-end", "alignItems": "center"}
    }
  },
  "propertyOrder": ["layout"]
}
```

切换方向时，后两行的图标和提示会按新的主轴、交叉轴更新。字段值是一个样式对象，编辑某一项时会保留已有的其他样式，如 `gap`。容器组件负责设置 `display`，可将回调中的 `layout` 直接用于渲染。

```jsx
<div style={{ display: 'flex', ...props.layout }}>{props.children}</div>
```

### 字体样式 `text-style`

只开放标题的字号、字重和颜色时，把 `fields` 设为 `["fontSize","fontWeight","color"]`。这样使用者只看到三项，已有的其他样式仍保留在 `titleStyle` 里。

省略 `fields` 时，可编辑字号、字重、文字颜色、行高和字体。展开更多字体样式还可以设置斜体、文字装饰和对齐。

**用品牌色做标题色。** 点击文字颜色旁的色块，在「主题颜色」中选择「品牌色 · 主色」。`titleStyle.color` 写入 `"var(--brand-color)"`，字号和字重保持原值。找不到色块时，检查 `fields` 中是否包含 `color`。

<img src="/images/configuration-types/text-style.png" width="460" alt="标题字体使用品牌主色、18 号字和粗体">

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "titleStyle": {
      "type": "text-style",
      "title": "标题字体",
      "fields": ["fontSize", "fontWeight", "color"],
      "default": {"fontSize": 18, "fontWeight": "bold", "color": "var(--brand-color)"}
    }
  },
  "propertyOrder": ["titleStyle"]
}
```

上例可直接渲染为 `<h3 style={props.titleStyle}>成交额</h3>`。清除颜色只删除 `color`，此时 `titleStyle` 为 `{"fontSize":18,"fontWeight":"bold"}`。

### 边框 `border`

卡片四边和图表描边需要的数据格式不同。选择「边框样式」，打开高级设置里的「边框格式」，按组件的取值方式选择「容器四边」或「报表描边」。手写 Schema 时建议明确填写 `borderMode`。JSONEditor 也支持 `border-style` 这个别名。

**用品牌色画边框。** 点击线型右侧的色块，在「主题颜色」里选择「品牌色 · 主色」。先看正在编辑的对象，再核对对应的值。

- 卡片选中「全部」时，`frame.border` 为 `"2px dashed var(--brand-color)"`。只选「上边」时，换色只影响上边。
- 图表描边单独保存颜色，`stroke.borderColor` 为 `"var(--brand-color)"`，宽度和线型保持原值。

| `borderMode` | 适用场景 | 输出示例 |
| --- | --- | --- |
| `theme`（设计器新建时） | 容器的四边可统一或分别设置。支持 CSS 长度，非零纯数字会补上 `px`。 | `{"border":"2px dashed var(--brand-color)"}` |
| `chart`（手写省略模式时） | 整圈图表描边，宽度为非负数，线型可选实线、虚线、点线。 | `{"borderWidth":2,"borderType":"solid","borderColor":"#333333"}` |

<img src="/images/configuration-types/border.png" width="460" alt="卡片边框按方向设置 CSS 长度，图表描边统一设置数值宽度">

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "frame": {
      "type": "border", "title": "卡片边框", "borderMode": "theme",
      "default": {"border": "2px dashed var(--brand-color)"}
    },
    "stroke": {
      "type": "border", "title": "图表描边", "borderMode": "chart",
      "default": {"borderWidth": 2, "borderType": "solid", "borderColor": "#333333"}
    }
  },
  "propertyOrder": ["frame", "stroke"]
}
```

选中「上边」，把粗细改为 `1`。此时 `frame` 按方向保存，可以直接传给 React 的 `style`。

```json
{
  "borderTop": "1px dashed var(--brand-color)",
  "borderRight": "2px dashed var(--brand-color)",
  "borderBottom": "2px dashed var(--brand-color)",
  "borderLeft": "2px dashed var(--brand-color)"
}
```

切回「全部」只回显四边共有的线型和颜色。把粗细统一改为 `2px`，四边相同后又会合并成一条 `border`。单独清除颜色会保留粗细和线型。

### 圆角 `border-radius`

选择「圆角样式」。四个角一样圆时，用统一模式。下例的 `radius` 是 `"8px"`，也可以用数字。切到「独立四角」会把统一值复制给四个角。把左上角改为 `12px`，再看 `radius`，它现在是一个对象。

| 左上 | 右上 | 右下 | 左下 |
| --- | --- | --- | --- |
| `top-left-border-radius` | `top-right-border-radius` | `bottom-right-border-radius` | `bottom-left-border-radius` |

切回统一模式会采用左上角的值。需要将四个值拼成 CSS `border-radius` 时，按表格从左到右的顺序读取。

![圆角的渲染效果](/images/configuration-types/border-radius.png)

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "radius": {"type": "border-radius", "title": "卡片圆角", "default": "8px"}
  },
  "propertyOrder": ["radius"]
}
```

### 背景与阴影 `background-style`

在设计器打开「背景与阴影样式」的「样式用途」。给卡片设底色、渐变或背景图时选「容器样式」`theme`。给图表设置背景色和阴影参数时选「图表样式」`chart`。要写嵌套选择器时选「自定义 CSS」`custom-css`。容器纯色背景、图表背景和阴影色共用[取色面板](#颜色-color)。

**用品牌色做背景。** 下例的卡片初始背景为 `var(--brand-color-tint)`。点击「纯色」旁的色块，在「主题颜色」中选择「品牌色 · 主色」。检查 `background.background`，它会变为 `"var(--brand-color)"`，原来的 `boxShadow` 保持不变。

在图表模式下，点击「背景颜色」或「阴影颜色」旁的色块选择同一主色，`"var(--brand-color)"` 会分别写入 `backgroundColor` 或 `shadowColor`。

<span id="背景与阴影-background-shadow"></span>

手写配置时，类型名使用 `background-style`。若已有字段写的是 `background-shadow`，只需更新 `type`，保留字段 key 和 `styleMode`。

<img src="/images/configuration-types/background-style.png" width="460" alt="卡片使用品牌背景色变量和阴影 sm 预设">

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "background": {
      "type": "background-style",
      "title": "卡片背景",
      "styleMode": "theme",
      "default": {"background": "var(--brand-color-tint)", "boxShadow": "0 1px 2px 0 rgba(0, 0, 0, 0.05)"}
    }
  },
  "propertyOrder": ["background"]
}
```

| 模式 | 操作及结果 |
| --- | --- |
| `theme`（默认） | 纯色、CSS 渐变或图片写入 `background`。输入图片地址会包装为 `url("…")`。选「无」删除 `background`。阴影预设写入 `boxShadow`，选「无阴影」写入 `"none"`，清空选择则删除该属性。 |
| `chart` | 分别设置 `backgroundColor`、`shadowColor`、`shadowBlur`、`shadowOffsetX`、`shadowOffsetY`。模糊半径非负，偏移可为负值。 |
| `custom-css` | 编辑 CSS 声明和嵌套选择器。点击「应用 CSS」并解析成功后替换字段对象。语法出错时保留草稿和上次保存的值。 |

例如在 `custom-css` 模式下输入 `&:hover { background-color: var(--brand-color-tint); }`，应用后得到 `{"&:hover":{"background-color":"var(--brand-color-tint)"}}`。这类嵌套规则需要交给支持选择器的样式处理工具。

#### 让描边和阴影写入同一个对象

图表常要求 `borderWidth` 和 `shadowBlur` 并排放在 `column` 里。如下例，把描边和阴影控件都放进 `column` 分组，两个都用 `chart` 模式并开启「写入同层字段」`bindToParent: true`。

**示例 Schema**

```json
{
  "type": "object",
  "properties": {
    "column": {
      "type": "object",
      "title": "柱形外观",
      "properties": {
        "strokePanel": {"type": "border", "title": "描边", "borderMode": "chart", "bindToParent": true},
        "shadowPanel": {"type": "background-style", "title": "阴影", "styleMode": "chart", "bindToParent": true}
      },
      "propertyOrder": ["strokePanel", "shadowPanel"]
    }
  },
  "propertyOrder": ["column"]
}
```

将描边宽度设为 2、阴影模糊设为 4，结果形如 `{"column":{"borderWidth":2,"shadowBlur":4}}`。两个面板名只用于表单布局，`column` 的其他属性会保留。容器四边、容器背景和自定义 CSS 始终写入自身字段。`bindToParent` 也适用于[日期范围](./dates.md#日期或时间范围-date-range)。

<!-- #endregion style -->
