# 36 种配置类型 {#配置类型参考}

先按任务选类型，再打开独立页面查看实际渲染效果、运行示例和参数表。设计器类型名与 Schema 的 `type` 一一对应，扩展项目可用 [schemaRegistry](../guide/schema-editor.md#查询与扩展配置类型) 查询注册结果。

| 我想让用户做什么 | 查看示例 | 常见结果 |
| --- | --- | --- |
| 写标题、排版、编辑源码 | [文本与内容](./content.md) | 文本、HTML 或解析后的 JSON 值 |
| 调整数值、评分、勾选指标 | [开关、数字与选择](./selection.md) | 布尔值、数字、选项值、整行对象或数组 |
| 选择日期、时刻或起止范围 | [日期与时间](./dates.md) | 时间字符串或两个端点 |
| 编辑分组或增删系列 | [对象与数组](./structure.md) | 分组对象或一组数据 |
| 设置取数请求 | [数据源配置](./data-source.md) | 请求配置对象 |
| 上传封面、填写公式 | [功能配置](./features.md) | 图片地址或表达式字符串 |
| 配置组件之间的联动 | [事件](./events.md) | `cmpEvent.onEvent` 中的事件与有序动作 |
| 调整颜色、间距、对齐和背景，编写 CSS | [尺寸与样式](./style.md) | CSS 值、样式对象或图表参数 |

## 运行任一类型 {#run}

1. 在类型页点「运行示例」，修改表单后在下方查看完整 JSON。弹窗较大时可在新窗口打开。
2. 本地接入时先[下载示例工程](/play/examples.zip)。将 `main.jsx` 中的导入路径改为 `./Field.jsx`，保留导入名。下面的 `Field.jsx` 默认加载透明度滑块，将路径 `./fields/slider.json` 换成目标类型即可。
3. 将字段合并到已有分组时，复制 `properties` 中的定义，同时在该组 `propertyOrder` 里加入对应的 key。输入数据可用 `schema2json(model, saved)` 初始化。

<<< ../examples/Field.jsx

数组、接口、图片和事件示例带有已有数据，分别读取 `saved.json` 中对应的项。事件还需要传入 `events.json`。例如在入口文件中运行事件示例。

```jsx
import React from 'react'
import { createRoot } from 'react-dom/client'
import Field from './Field.jsx'
import model from './fields/event-action.json'
import saved from './saved.json'
import options from './events.json'

// 目录由应用提供，每个组件只保存自己的事件与动作。
createRoot(document.getElementById('root')).render(
  <Field model={model} saved={saved['event-action']} options={options} />
)
```

## 文本与链接

| 配置类型 | 用途 | 字段值 |
| --- | --- | --- |
| <span id="单行文本-input"></span>[单行文本 `input`](./input.md) | 命名指标、按钮或栏目，允许用户在推荐文案之外自由填写。 | 字符串 |
| <span id="多行文本-textarea"></span>[多行文本 `textarea`](./textarea.md) | 填写多行说明、统计口径或换行提示，展示端自行控制换行。 | 含换行的字符串 |
| <span id="链接地址-url"></span>[链接地址 `url`](./url.md) | 给卡片配置详情页、站内路由或带变量的跳转地址。 | 原始地址字符串 |

## 富文本与源码

| 配置类型 | 用途 | 字段值 |
| --- | --- | --- |
| <span id="富文本-text-editor"></span>[富文本 `text-editor`](./text-editor.md) | 编辑带段落、强调和列表的公告或帮助内容。 | HTML 字符串 |
| <span id="html-源码-htmlarea"></span>[HTML 源码 `htmlarea`](./htmlarea.md) | 维护由业务组件解析的 HTML 片段，例如空状态模板。 | HTML 源码字符串 |
| <span id="javascript-源码-codearea"></span>[JavaScript 源码 `codearea`](./codearea.md) | 维护函数或脚本源码，需要静态语法检查时使用。 | JavaScript 源码字符串 |
| <span id="json-源码-json"></span>[JSON 源码 `json`](./json.md) | 编辑嵌套筛选条件、扩展参数或结构由接口决定的数据。 | 解析后的 JSON 值 |

## 开关、数值与评分

| 配置类型 | 用途 | 字段值 |
| --- | --- | --- |
| <span id="开关-boolean"></span>[开关 `boolean`](./boolean.md) | 控制某项能力是否开启，例如显示图例、显示单位。 | 布尔值 |
| <span id="数字输入-number"></span>[数字输入 `number`](./number.md) | 输入金额、阈值或行数，需要精确的步进和范围限制。 | 数字 |
| <span id="数值滑块-slider"></span>[数值滑块 `slider`](./slider.md) | 在上下限内预览透明度、缩放比例等连续变化。 | 数字 |
| <span id="星级评分-input-rate"></span>[星级评分 `input-rate`](./input-rate.md) | 选择满意度或推荐等级，允许整星或半星。 | 数字 |

## 枚举与层级选择

| 配置类型 | 用途 | 字段值 |
| --- | --- | --- |
| <span id="单选框-radio"></span>[单选框 `radio`](./radio.md) | 从少量明确可见的选项中选一个，方便并排比较。 | 一个选项值 |
| <span id="按钮组单选-button-group-select"></span>[按钮组单选 `button-group-select`](./button-group-select.md) | 切换互斥的视图或布局模式，希望当前状态醒目可见。 | 一个选项值 |
| <span id="下拉选择-select"></span>[下拉选择 `select`](./select.md) | 可选项较多，需要搜索，或要同时保存文案和值。 | 选项值、对象或对应数组 |
| <span id="单选一个-api-字段"></span><span id="多选图表指标"></span><span id="表格参数与回显"></span><span id="表格选择-input-table"></span>[表格选择 `input-table`](./input-table.md) | 对照名称和字段名选择指标，同时保留单位等未展示的信息。 | 行对象或行对象数组 |
| <span id="复选框-checkboxes"></span>[复选框 `checkboxes`](./checkboxes.md) | 勾选可同时生效的图表元素或展示区域。 | 选项值数组 |
| <span id="级联选择-cascader"></span>[级联选择 `cascader`](./cascader.md) | 逐级选择分类、区域或数据域，保存完整路径以区分同名节点。 | 路径数组或路径数组的数组 |

## 日期与时间

| 配置类型 | 用途 | 字段值 |
| --- | --- | --- |
| <span id="日期-date"></span>[日期 `date`](./date.md) | 只选择某个自然日，例如报表统计基准日。 | YYYY-MM-DD 字符串 |
| <span id="日期时间-date-time"></span>[日期时间 `date-time`](./date-time.md) | 选择精确到分钟的快照、预约或发布时间。 | YYYY-MM-DD HH:mm 字符串 |
| <span id="时刻-time"></span>[时刻 `time`](./time.md) | 设置每天重复的开门、提醒或刷新时刻。 | HH:mm:ss 字符串 |
| <span id="日期或时间范围-date-range"></span>[日期或时间范围 `date-range`](./date-range.md) | 编辑一对起止端点，适合查询区间和营业时间。 | 含两个端点的对象 |

## 对象与数组

| 配置类型 | 用途 | 字段值 |
| --- | --- | --- |
| <span id="对象-object"></span>[对象 `object`](./object.md) | 把固定的相关属性组织成一组，例如指标标题、数值和单位。 | 按字段名组织的对象 |
| <span id="面板摘要和行操作"></span><span id="数组-array"></span>[数组 `array`](./array.md) | 允许用户新增、复制、排序和移除同结构的图表系列。 | 有序数组 |

## 数据源配置

| 配置类型 | 用途 | 字段值 |
| --- | --- | --- |
| <span id="接口配置-api"></span>[接口配置 `api`](./api.md) | 为报表配置请求方法、地址、请求头、参数和缓存，交给宿主执行。 | 请求配置对象 |

## 功能配置

| 配置类型 | 用途 | 字段值 |
| --- | --- | --- |
| <span id="图片上传-input-image"></span>[图片上传 `input-image`](./input-image.md) | 给商品或卡片上传一张封面图，读取服务端返回的图片地址。 | 图片 URL 字符串 |
| <span id="公式-input-formula"></span>[公式 `input-formula`](./input-formula.md) | 让使用者编写业务计算规则，并在保存前用一份独立数据试算。 | 公式源码字符串 |

## 事件

| 配置类型 | 用途 | 字段值 |
| --- | --- | --- |
| <span id="事件配置-event-action"></span>[事件配置 `event-action`](./event-action.md) | 设计组件触发事件后的动作顺序、参数和目标组件。 | 以事件名为键的规则对象 |

## 尺寸与样式

| 配置类型 | 用途 | 字段值 |
| --- | --- | --- |
| <span id="颜色-color"></span>[颜色 `color`](./color.md) | 为按钮、图例或标题选择固定颜色或主题变量。 | CSS 颜色字符串 |
| <span id="带单位的数值-quantity"></span>[带单位的数值 `quantity`](./quantity.md) | 编辑一个包含单位的长度，如间隔、宽度或字号。 | 带单位的字符串 |
| <span id="内外边距-padding-margin"></span>[内外边距 `padding-margin`](./padding-margin.md) | 调整卡片内部留白及它与相邻组件的距离，支持四边统一设置或逐边编辑。 | 含 margin、padding 和 quantity 的对象 |
| <span id="内部对齐-flex-style"></span>[内部对齐 `flex-style`](./flex-style.md) | 在弹性布局中组合排列方向、主轴分布与交叉轴对齐。 | Flex 样式对象 |
| <span id="字体样式-text-style"></span>[字体样式 `text-style`](./text-style.md) | 按需开放标题的字体、字重、颜色、行高和对齐方式。 | 文字样式对象 |
| <span id="边框-border"></span>[边框 `border`](./border.md) | 设置容器四边的宽度、线型和颜色，或统一调整图表描边。 | 容器边框或图表描边对象 |
| <span id="圆角-border-radius"></span>[圆角 `border-radius`](./border-radius.md) | 给卡片设置相同圆角，或分别编辑四角。 | 统一长度或四角对象 |
| <span id="背景与阴影-background-shadow"></span><span id="让描边和阴影写入同一个对象"></span><span id="背景与阴影-background-style"></span>[背景与阴影 `background-style`](./background-style.md) | 配置卡片的底色、渐变、背景图和阴影，或为图表、嵌套选择器提供样式。 | 背景和阴影样式对象 |
| <span id="自定义样式-css-code"></span>[自定义样式 `css-code`](./css-code.md) | 编写 CSS 声明和选择器，解析成功后实时更新样式。 | 嵌套样式对象 |
