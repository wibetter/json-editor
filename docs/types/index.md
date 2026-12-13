# 配置类型参考

以下 38 种配置类型按用途分组，依次给出选型场景、Schema 和属性值的写入格式。其中 34 种可在默认设计器中选择，最后一组的 4 种用于接入已有组件。检查当前设计器的实际注册项可调用 `schemaRegistry.getAllTypes()`。

每种配置类型都提供一份可直接传给 `JSONEditor` 的 `schemaData`。例如透明度示例中的 `"type": "slider"` 决定控件，字段值从 `jsonData.opacity` 读取。集成到已有组件时，可以取出 `properties` 中的字段定义，并将它的 key 加入目标分组的 `propertyOrder`。把任一示例保存为 `schema.json` 后，可用下面的代码渲染属性面板。部分效果图展示了填入示例值或展开设置后的状态，可先按说明操作再查看结果。

```jsx
import JSONEditor from '@wibetter/json-editor'
import '@wibetter/json-editor/lib/index.css'
import schemaData from './schema.json'

export default function ConfigPanel() {
  return <JSONEditor schemaData={schemaData} />
}
```

完整的宿主绑定方式见[指标卡接入示例](../guide/quick-start.md)。


<!-- #region text -->

## 文本与资源

标题、说明、链接和上传地址都可以直接作为组件的字符串属性。

### 单行文本 `input`

适合组件标题、指标名、字段编码等字符串属性。可以用 `placeholder` 提示输入，用 `autoComplete` 加 `options` 提供候选词。普通输入框在回车或移开光标时提交。例如选择「成交额」后，组件收到字符串 `"成交额"`。

**示例效果图**

![单行文本的渲染效果](/images/configuration-types/input.png)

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

开启 `autoComplete` 后，输入框在 Flex 布局中可能随内容收缩，下拉列表也会跟着变窄。要复现上图，给包裹 `JSONEditor` 的容器加上 `className="metric-name-example"`，并应用以下样式。

```css
.metric-name-example .ant-select-auto-complete {
  width: 100%;
}
```

### 多行文本 `textarea`

用于指标口径、图表说明等纯文本属性。存储值保留用户输入的换行。示例初始显示两行。

**示例效果图**

![多行文本的渲染效果](/images/configuration-types/textarea.png)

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

用于卡片的详情页地址。宿主可将该值绑定到链接的 href。按回车或离开输入框后，字段写入地址字符串，例如 `"https://example.org/reports/sales"`。

**示例效果图**

![链接地址的渲染效果](/images/configuration-types/url.png)

```json
{
  "type": "object",
  "properties": {
    "detailsUrl": {"type": "url", "title": "详情页地址", "placeholder": "https://example.org/reports/sales"}
  },
  "propertyOrder": ["detailsUrl"]
}
```

### 图片上传 `input-image`

给 `uploadAction` 填入业务自己的上传接口。控件默认以 POST 发送名为 `file` 的文件字段。`accept` 控制文件选择范围，也可通过编辑器的 `options.uploadAction`、`options.uploadMethod`、`options.uploadAccept` 设置公共配置。

**示例效果图**

![图片上传的渲染效果](/images/configuration-types/input-image.png)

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

接口返回 `{ "url": "/uploads/poster.png" }` 后，字段写入 `"/uploads/poster.png"`；移除图片后写入空字符串。要复用一张现成的图片，只录入地址时可以使用 `url`。

<!-- #endregion text -->

<!-- #region editors -->

## 富文本、源码与公式

先确定组件消费的数据格式，再选择编辑器。富文本和 HTML 源码可以写出 HTML 字符串，JSON 编辑器提交解析后的值，公式编辑器保存可供宿主求值的表达式。

### 富文本 `text-editor`

给公告或帮助卡片开放带排版的内容属性，面板提供段落、粗体和列表等工具。初始值和编辑结果都是 HTML 字符串。已有内容需要排版后展示时，业务页面可沿用 `text-editor-box` 容器样式，并按应用对 HTML 的信任规则展示内容。

**示例效果图**

![富文本的渲染效果](/images/configuration-types/text-editor.png)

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

适合直接编写 HTML 标签。用户编辑代码文本，字段保存 HTML 源码，例如 `"<p>暂无数据</p>"`。

**示例效果图**

![HTML 源码的渲染效果](/images/configuration-types/htmlarea.png)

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

用于维护函数定义等 JavaScript 文本，字段保存代码字符串。当前控件会在编辑时用 `eval` 检查输入，输入的 JavaScript 可能在页面中执行。请将编辑权限限于可信的代码作者。以下示例只定义一个函数。

**示例效果图**

![JavaScript 源码的渲染效果](/images/configuration-types/codearea.png)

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

适合结构开放的数据，例如业务额外参数。编辑器会解析输入，将合法 JSON 作为值提交。输入 `{"limit":20}` 得到一个对象；临时少写括号时会保留草稿并提示错误。若需要逐项展示固定字段，可用 [object](./structure.md#对象-object)。

**示例效果图**

![JSON 源码的渲染效果](/images/configuration-types/json.png)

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

### 公式 `input-formula`

点击 ƒ 按钮插入变量和函数。变量列表自动显示同一对象的其他字段。下例中，选择「线上成交额」和「门店成交额」可以组成公式 `web + store`，按默认值试算得到 `15`。保存的值是公式原文。应用读取和计算这个值的方法见[字段联动与公式](../guide/linkage.md)。

**示例效果图**

![公式的渲染效果](/images/configuration-types/input-formula.png)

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

<!-- #endregion editors -->

<!-- #region numbers -->

## 开关、数值与评分

开关保存布尔值，另外三类控件保存数值。用输入框精确指定数值，用滑块调节区间，用星级表达评分。

### 开关 `boolean`

适合只有开与关两种状态的设置，例如指标值后是否显示单位。默认值和结果都用 JSON 布尔值 `true`、`false`，写默认值时去掉引号。

**示例效果图**

![开关的渲染效果](/images/configuration-types/boolean.png)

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

用于图表阈值、轴刻度等需要精确输入的数值。`minimum`、`maximum` 设上下界，`step` 设加减步长，`precision` 设小数位数。下例从 9.5 加一步得到数字 `10`。需要负数时显式设置负的最小值。

**示例效果图**

![数字输入的渲染效果](/images/configuration-types/number.png)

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

适合在区间内拖选，例如透明度。默认范围为 0 到 100、步长为 1。最大值须大于最小值，步长须为正数。下例每格为 0.1，拖到六成时保存数字 `0.6`。

**示例效果图**

![数值滑块的渲染效果](/images/configuration-types/slider.png)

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

`count` 设置星星总数，默认为 5，`allowHalf` 开启半星，`allowClear` 控制能否再次点击清除。可用英文逗号分隔 `tooltips`，为各星级设置提示。点选三星半会保存数字 `3.5`。

**示例效果图**

![星级评分的渲染效果](/images/configuration-types/input-rate.png)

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

把展示文案放在 `label`，业务标识放在 `value`。控件选择取决于是否多选、选项数量和是否需要返回层级路径。

### 单选框 `radio`

适合把少量互斥选项全部展示出来。`options` 中的 `label` 显示给用户，选中的 `value` 进入 JSON。`default` 使用其中一个 `value`。下例选「纵向」后保存 `"vertical"`。

**示例效果图**

![单选框的渲染效果](/images/configuration-types/radio.png)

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

选择规则与单选框相同，用一组按钮显示选项。`vertical: true` 可纵向排列。下例点击「紧凑」得到 `"compact"`。

**示例效果图**

![按钮组单选的渲染效果](/images/configuration-types/button-group-select.png)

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

选项较多时可以用下拉框。默认单选，保存一个 `value`；打开 `multiple` 后，保存选中的值数组。支持 `showSearch`、`allowClear`。要在结果中也记录文案，可以开启 `withLabel`，每个选中项变为 `{ "label": "成交额", "value": "revenue" }`。

**示例效果图**

![下拉选择的渲染效果](/images/configuration-types/select.png)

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

适合选择 API 字段等需要对照多列信息的场景。默认单选，选中第一行后，字段值为 `{"key":"value","value":123,"label":"数字"}`，输入框显示「数字」。候选行中未展示的字段也会随整行保存。

<img src="/images/configuration-types/input-table.png" width="460" alt="API 字段的下拉表格，当前选中 name，输入框显示文本">

```json
{
  "type": "input-table",
  "title": "API 字段",
  "columns": [{"name": "key", "label": "API字段"}, {"name": "label", "label": "字段类型"}],
  "options": [
    {"key": "value", "value": 123, "label": "数字"},
    {"key": "name", "value": "name", "label": "文本"}
  ]
}
```

设置 `"multiple": true` 可开启多选。点击一行即可选中或取消，弹层保持展开。多选值是按选择顺序排列的对象数组。`default` 在单选时填写一个选项对象，多选时填写对象数组。清空单选保存 `""`，清空多选保存 `[]`。

回显依次取 `label`、`value`、`key`，数字 `0` 和布尔值 `false` 均可显示。每行的标识依次取 `key`、`value`、`label` 中首个非空字符串、数字或布尔值，各行标识须唯一。更新候选行后按标识匹配，候选行已移除时仍可回显先前保存的对象。

`showSearch` 和 `allowClear` 默认开启。搜索匹配展示列，忽略首尾空格和英文大小写。方向键移动焦点，Enter 选择，Esc 收起。`readOnly` 用于只读回显。

### 复选框 `checkboxes`

适合把多个独立选项同时展示。结果与默认值都是数组。下例全部勾选后得到 `["title", "legend"]`。

**示例效果图**

![复选框的渲染效果](/images/configuration-types/checkboxes.png)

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

把选项按层级放进 `children`，适用于数据域与指标等树形目录。单选保存一条路径，例如 `["sales", "revenue"]`。打开 `multiple` 后结果是多条路径组成的数组。

**示例效果图**

![级联选择的渲染效果](/images/configuration-types/cascader.png)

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

单点选择器保存字符串。报表时间窗口使用范围控件，一次写入两个端点，可选择写进字段自身或直接父对象。

### 日期 `date`

选择某一天，可用于报表基准日。默认值和结果采用 `YYYY-MM-DD`，例如 `"2026-06-01"`。

**示例效果图**

![日期的渲染效果](/images/configuration-types/date.png)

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

同时选择日期和时间，可用于数据快照时间。使用 24 小时制，结果格式为 `YYYY-MM-DD HH:mm`。

**示例效果图**

![日期时间的渲染效果](/images/configuration-types/date-time.png)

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

只选一天中的时间，例如每天开放的时刻。初始值按 `HH:mm` 读取，选择后保存时间选择器返回的字符串。单点选择器沿用其默认显示格式，返回值可包含秒，例如 `"09:30:00"`。

**示例效果图**

![时刻的渲染效果](/images/configuration-types/time.png)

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

适合报表统计周期、每日查询时段。在同一个字段里保存对象，默认键是 `rangeStart` 和 `rangeEnd`。选择或清空时两个键一起更新，对象内的其他属性保留。用 `startKey` 和 `endKey` 可以更名，两者必须非空且不同。

**示例效果图**

![日期或时间范围的渲染效果](/images/configuration-types/date-range.png)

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

选上午九点到下午五点，得到 `{ "opensAt": "09:00", "closesAt": "17:00" }`。清空后两个端点均为空字符串。

| `timeType` | 端点格式 | 示例 |
| --- | --- | --- |
| `date`（默认） | `YYYY-MM-DD` | `"2026-06-01"` |
| `date-time` | `YYYY-MM-DD HH:mm` | `"2026-06-01 09:00"` |
| `time` | `HH:mm` | `"09:00"` |

如果已有 JSON 把起止值与其他属性放在同一层，可开启 `bindToParent: true`。例如把上述控件放在 `schedule.properties.hoursPanel`，开启后会写入 `schedule.opensAt` 和 `schedule.closesAt`。这适用于直接父级为对象的字段。

<!-- #endregion dates -->

<!-- #region structure -->

## 对象、数组与接口

对象用于属性分组，数组用于重复的列或系列，接口控件把请求参数序列化为一个对象。

### 对象 `object`

将一组字段放在同一个键下。例如把标题和单位放进名为 `content` 的对象，指标卡就可以从 `props.content.unit` 读取单位。用 `properties` 声明子字段，`propertyOrder` 指定顺序。

**示例效果图**

![对象的渲染效果](/images/configuration-types/object.png)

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

填好后该字段的值形如 `{"title":"成交额","unit":"元"}`。需要直接显示组内字段时，可设 `wrapWithPanel: false`。长表单可以用 `enablePagination: true` 和 `pageSize` 分页。

### 数组 `array`

用于结构相同、数量可变的条目，例如图表的多个数据系列。把单个系列的字段放在 `items` 下，用户新增一行就会得到同样的输入框。

**示例效果图**

![数组的渲染效果](/images/configuration-types/array.png)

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

配置两个系列后，数组值可以是 `[{"name":"成交额","lineWidth":2},{"name":"目标值","lineWidth":3}]`。行内填写的内容只影响当前行。上例在新增和删除时把行数限制为 1 至 10，每页显示 5 行；希望首次显示零行时可在 `jsonData` 的对应字段传入 `[]`。

### 接口配置 `api`

将一个字段交给用户维护请求设置。例如下面的字段用于设置指标查询的数据接口。

**示例效果图**

![接口配置的渲染效果](/images/configuration-types/api.png)

```json
{
  "type": "object",
  "properties": {
    "metricsApi": {"type": "api", "title": "指标查询接口"}
  },
  "propertyOrder": ["metricsApi"]
}
```

点输入框右侧的齿轮，在「接口设置」选择发送方式和数据格式，填写 URL，在「HTTP配置」填写请求头与参数，点「确定」写回。请求方式保存为小写；开启缓存时，`cache` 为毫秒数；空的请求头和参数会省略。下面是一份填写后的字段值。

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

控件负责收集这些设置。由业务应用读取该对象并发送请求。

<!-- #endregion structure -->

<!-- #region style -->

## 尺寸与样式

将这些字段放在组件的外观分组。先对照组件已有的样式协议选择控件，再决定将整个字段传入组件，还是把其中的属性映射到 CSS。

### 颜色 `color`

在「主题颜色」中可以按名称、变量名或色值搜索品牌色、中性色和辅助色。选中后保存 CSS 变量引用，例如 `"var(--brand-color)"`。更换主题后，使用该变量的预览同步更新，JSON 保持原值。

在「自定义颜色」中可以取色、调整透明度或输入 CSS 颜色。取色器保存 `"rgba(24,144,255,0.5)"` 这样的颜色字符串。「透明」保存 `"transparent"`，清除独立颜色字段保存 `"initial"`。常用颜色最多显示八种，可点击「编辑」移除。

**示例效果图**

![颜色的渲染效果](/images/configuration-types/color.png)

```json
{
  "type": "object",
  "properties": {
    "buttonColor": {"type": "color", "title": "按钮颜色", "default": "var(--brand-color)"}
  },
  "propertyOrder": ["buttonColor"]
}
```

### 带单位的数值 `quantity`

填一个数字并选择单位，最终值是 `"16px"` 或 `"1.5rem"` 这样的字符串。手写时需要提供两个子定义，`unit` 管数值，`quantity` 管单位和可选项。设计器选择此配置类型后会自动生成这两个子项。

**示例效果图**

![带单位的数值的渲染效果](/images/configuration-types/quantity.png)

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

用于同时调整内边距和外边距。可分别填写上、右、下、左，也可联动四边。手写时保留 `margin`、`padding`、`quantity` 三个子定义，通过 `properties.quantity.default` 设置单位。

**示例效果图**

![内外边距的渲染效果](/images/configuration-types/padding-margin.png)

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

写入值是一个对象，例如 `{"margin":"4px 4px 4px 4px","padding":"8px 8px 8px 8px","quantity":"px"}`。只需要单个间距时可以使用上面的 `quantity`。

### 内部对齐 `flex-style`

用于配置 Flex 容器中的子元素，例如让卡片操作区的按钮横向靠右排列，或让空状态图标和文字纵向居中。设计器中选择「内部对齐」，在高级设置中可以指定默认对齐方式或开启只读。

**示例效果图**

![内部对齐的渲染效果](/images/configuration-types/flex-style.png)

| 图标行 | 写入属性 | 可选值 | 内置默认值 |
| --- | --- | --- | --- |
| 排列方向 | `flexDirection` | `row`、`column`、`row-reverse`、`column-reverse` | `row` |
| 主轴对齐 | `justifyContent` | `flex-start`、`center`、`flex-end`、`space-between`、`space-around` | `flex-start` |
| 交叉轴对齐 | `alignItems` | `flex-start`、`center`、`flex-end`、`baseline`、`stretch` | `stretch` |

下例将对齐值保存在 `layout`。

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

文字颜色可以选择主题变量，也可直接输入 CSS 颜色。清除颜色时只删除样式对象的 `color` 属性。

适合编辑标题、图例或正文的样式对象。通过 `fields` 指定开放给用户的属性，未开放的属性保存在原对象里。默认可编辑字号、字重、文字颜色、行高和字体，展开更多字体样式可设置斜体、文字装饰和对齐。

**示例效果图**

![字体样式的渲染效果](/images/configuration-types/text-style.png)

```json
{
  "type": "object",
  "properties": {
    "titleStyle": {
      "type": "text-style",
      "title": "标题字体",
      "fields": ["fontSize", "fontWeight", "color"]
    }
  },
  "propertyOrder": ["titleStyle"]
}
```

使用者设置字号和粗体后，值形如 `{"fontSize":18,"fontWeight":"bold"}`。业务页面可以把这组属性交给标题渲染逻辑。

### 边框 `border`

表单也接受 `border-style` 作为 `border` 的别名。边框颜色可以选择主题变量，例如 `1px solid var(--brand-color)`。

设计器新建的边框使用 `borderMode: "theme"`。选中「全部」可同时设置四边，选中一个方向可单独修改该边。粗细可填写 `2px`、`0.1rem` 等 CSS 长度，非零纯数字会自动补上 `px`。

**示例效果图**

![边框的渲染效果](/images/configuration-types/border.png)

```json
{
  "type": "object",
  "properties": {
    "frame": {"type": "border", "title": "卡片边框", "borderMode": "theme"},
    "stroke": {"type": "border", "title": "图表描边", "borderMode": "chart"}
  },
  "propertyOrder": ["frame", "stroke"]
}
```

四边的粗细、线型和颜色都相同时，`frame` 自动合并为 `{"border":"2px dashed rgb(201,127,127)"}`。单独修改上边后，`frame` 按方向保存，可直接传给 React 的 `style` 或用 `Object.assign(element.style, frame)` 应用到元素。

```json
{
  "borderTop": "1px dashed rgb(201,127,127)",
  "borderRight": "2px dashed rgb(201,127,127)",
  "borderBottom": "2px dashed rgb(201,127,127)",
  "borderLeft": "2px dashed rgb(201,127,127)"
}
```

指定 `borderMode: "chart"` 或省略模式时，控件编辑整圈图表描边，`stroke` 的值形如 `{"borderWidth":2,"borderType":"solid","borderColor":"#333333"}`。

### 圆角 `border-radius`

默认统一编辑四角，可保存数字或带单位的字符串。切到「独立四角」时，当前值会复制给四角。例如对象中的 `top-left-border-radius` 表示左上角，另三个键分别为 `top-right-border-radius`、`bottom-right-border-radius`、`bottom-left-border-radius`。切回统一模式时使用左上角的值。

**示例效果图**

![圆角的渲染效果](/images/configuration-types/border-radius.png)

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

`styleMode` 决定这个字段写出的对象结构。卡片背景可用 `theme`，图表阴影可用 `chart`，需要编辑嵌套 CSS 时用 `custom-css`。容器纯色背景、图表背景色和阴影色均支持主题变量。图表若只接受具体色值，可在渲染时从当前主题所在元素的 `getComputedStyle(element)` 读取变量的值。

**示例效果图**

![背景与阴影的渲染效果](/images/configuration-types/background-style.png)

```json
{
  "type": "object",
  "properties": {
    "background": {"type": "background-style", "title": "卡片背景", "styleMode": "theme"}
  },
  "propertyOrder": ["background"]
}
```

| 模式 | 操作及结果 |
| --- | --- |
| `theme`（默认） | 选择背景色和阴影，得到含 `background`、`boxShadow` 的对象。选择「无阴影」写入 `"none"`，清除选择会移除该阴影属性。 |
| `chart` | 设置 `backgroundColor`、`shadowColor`、`shadowBlur`、`shadowOffsetX`、`shadowOffsetY`。偏移可为负值。 |
| `custom-css` | 编辑 CSS 声明和嵌套选择器，点「应用 CSS」后写回字段对象。语法出错时可以在输入框内继续修改。 |

#### 让描边和阴影写入同一个对象

如果图表要求 `borderWidth` 和 `shadowBlur` 都在 `column` 上，可在 `column` 的两个子控件上开启 `bindToParent`。下面的 Schema 将这两个控件放在 `column` 分组。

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

将描边宽度设为 2、阴影模糊设为 4，结果形如 `{"column":{"borderWidth":2,"shadowBlur":4}}`。两个面板名只用于表单布局。支持这样写入同层属性的还有[日期范围](./dates.md#日期或时间范围-date-range)。

<!-- #endregion style -->

<!-- #region legacy -->

## 旧版盒模型、数据源与事件

这四种配置类型用于已有 Schema。JSONEditor 的完整入口注册了对应渲染器，默认设计器下拉框提供前面各组的 34 种配置类型。

### 盒子模型 `box-style`

用于已有页面的四向距离设置。可以锁定四边一起改，也可分别调整。结果形如 `{"unit":"4px 8px 4px 8px","quantity":"px"}`。同时管理内边距和外边距时可用 [padding-margin](./style.md#内外边距-padding-margin)。

**示例效果图**

![盒子模型的渲染效果](/images/configuration-types/box-style.png)

```json
{
  "type": "object",
  "properties": {
    "spacing": {
      "type": "box-style",
      "title": "旧版间距",
      "properties": {
        "unit": {"type": "input", "title": "单位数值", "default": "4px 8px 4px 8px"},
        "quantity": {
          "type": "select",
          "title": "单位",
          "default": "px",
          "options": [
            {"label": "px", "value": "px"},
            {"label": "rem", "value": "rem"},
            {"label": "em", "value": "em"},
            {"label": "%", "value": "%"}
          ]
        }
      },
      "propertyOrder": ["unit", "quantity"],
      "isContainer": false
    }
  },
  "propertyOrder": ["spacing"]
}
```

### 静态数据源 `datasource`

用 `properties.type.default` 固定数据来源。下例使用 `remote`，可保存 `{"data":"/api/metrics","filter":"() => {}"}`。使用本地 JSON 时，将该默认值改成 `local`，并将 `properties.data` 改为 `json` 控件。

**示例效果图**

![静态数据源的渲染效果](/images/configuration-types/datasource.png)

```json
{
  "type": "object",
  "properties": {
    "feed": {
      "type": "datasource",
      "title": "指标列表地址",
      "default": {"data": "/api/metrics", "filter": "() => {}"},
      "properties": {
        "type": {
          "type": "select",
          "title": "数据来源",
          "default": "remote",
          "options": [{"label": "本地数据", "value": "local"}, {"label": "接口数据", "value": "remote"}]
        },
        "data": {"type": "url", "title": "远程数据地址", "default": "/api/metrics"},
        "filter": {"type": "codearea", "title": "过滤器", "default": "() => {}"}
      },
      "propertyOrder": ["type", "data", "filter"],
      "isContainer": false
    }
  },
  "propertyOrder": ["feed"]
}
```

### 动态数据源 `dynamic-data`

用户可在本地数据和接口数据之间切换。当前选项写入 `type`（`local` 或 `remote`），本地内容和过滤函数保存在 `data` 和 `localFilter`，请求设置保存在 `config`。

**示例效果图**

![动态数据源的渲染效果](/images/configuration-types/dynamic-data.png)

```json
{
  "type": "object",
  "properties": {
    "source": {
      "type": "dynamic-data",
      "title": "指标数据",
      "default": {"type": "local", "data": "{\"sales\":12800}", "localFilter": "return data;"},
      "properties": {
        "type": {
          "type": "select",
          "title": "数据来源",
          "default": "local",
          "options": [{"label": "本地数据", "value": "local"}, {"label": "接口数据", "value": "remote"}]
        },
        "config": {
          "type": "api",
          "title": "接口配置",
          "properties": {
            "url": {"type": "url", "title": "请求地址", "default": "/api/metrics"},
            "method": {
              "type": "select",
              "title": "请求方式",
              "default": "get",
              "options": [{"label": "GET", "value": "get"}, {"label": "POST", "value": "post"}]
            },
            "headers": {
              "type": "json",
              "title": "请求头",
              "default": {}
            },
            "data": {
              "type": "json",
              "title": "请求参数",
              "default": {}
            },
            "dataType": {
              "type": "select",
              "title": "数据格式",
              "default": "json",
              "options": [
                {"label": "JSON", "value": "json"},
                {"label": "FormData", "value": "form-data"},
                {"label": "Form", "value": "form"}
              ]
            },
            "cache": {"type": "number", "title": "缓存时间"}
          },
          "propertyOrder": ["url", "method", "headers", "data", "dataType", "cache"]
        },
        "data": {"type": "json", "title": "数据内容", "default": "{\"sales\":12800}"},
        "localFilter": {"type": "codearea", "title": "过滤器", "default": "return data;"}
      },
      "propertyOrder": ["type", "config", "data", "localFilter"],
      "isContainer": false
    }
  },
  "propertyOrder": ["source"]
}
```

### 事件 `event`

触发事件保存事件名 `trigger` 和载荷 `eventData`，监听事件保存事件名 `register` 和处理函数字符串 `actionFunc`。下面的 Schema 包含两种面板。业务应用负责把配置接到事件系统。

**示例效果图**

![事件的渲染效果](/images/configuration-types/event.png)

```json
{
  "type": "object",
  "properties": {
    "selected": {
      "type": "event",
      "title": "选中指标事件",
      "default": {"trigger": "metricSelected", "eventData": {"metric": "revenue"}},
      "properties": {
        "type": {
          "type": "select",
          "title": "事件模式",
          "default": "emit",
          "options": [{"label": "监听", "value": "on"}, {"label": "触发", "value": "emit"}]
        },
        "trigger": {"type": "input", "title": "触发事件", "default": "metricSelected"},
        "eventData": {"type": "json", "title": "事件数据", "default": "{\"metric\":\"revenue\"}"}
      },
      "propertyOrder": ["type", "trigger", "eventData"],
      "isContainer": false
    },
    "listener": {
      "type": "event",
      "title": "接收指标事件",
      "default": {"register": "metricSelected", "actionFunc": "() => {}"},
      "properties": {
        "type": {
          "type": "select",
          "title": "事件模式",
          "default": "on",
          "options": [{"label": "监听", "value": "on"}, {"label": "触发", "value": "emit"}]
        },
        "register": {"type": "input", "title": "注册事件", "default": "metricSelected"},
        "actionFunc": {"type": "codearea", "title": "执行函数", "default": "() => {}"}
      },
      "propertyOrder": ["type", "register", "actionFunc"],
      "isContainer": false
    }
  },
  "propertyOrder": ["selected", "listener"]
}
```

<!-- #endregion legacy -->
