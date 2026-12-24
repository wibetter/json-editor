# 文本与内容

从保存格式开始选择。普通文案用文本框，带排版的内容用富文本，面向开发者的模板和脚本可直接维护源码。

[查看全部配置类型](./index.md) · [在 React 中运行示例](./index.md#run)

## 文本与链接

### 单行文本 `input` {#单行文本-input}

命名指标、按钮或栏目，允许用户在推荐文案之外自由填写。保存为字符串。

[查看示例与 API · 给指标命名](./input.md)

### 多行文本 `textarea` {#多行文本-textarea}

填写多行说明、统计口径或换行提示，展示端自行控制换行。保存为含换行的字符串。

[查看示例与 API · 输入两行指标口径](./textarea.md)

### 链接地址 `url` {#链接地址-url}

给卡片配置详情页、站内路由或带变量的跳转地址。保存为原始地址字符串。

[查看示例与 API · 设置卡片详情页](./url.md)

## 富文本与源码

### 富文本 `text-editor` {#富文本-text-editor}

编辑带段落、强调和列表的公告或帮助内容。保存为 HTML 字符串。

[查看示例与 API · 给报表说明加粗](./text-editor.md)

### HTML 源码 `htmlarea` {#html-源码-htmlarea}

维护由业务组件解析的 HTML 片段，例如空状态模板。保存为 HTML 源码字符串。

[查看示例与 API · 编写空状态模板](./htmlarea.md)

### JavaScript 源码 `codearea` {#javascript-源码-codearea}

维护函数或脚本源码，需要静态语法检查时使用。保存为 JavaScript 源码字符串。

[查看示例与 API · 编写标题格式化函数](./codearea.md)

### JSON 源码 `json` {#json-源码-json}

编辑嵌套筛选条件、扩展参数或结构由接口决定的数据。保存为解析后的 JSON 值。

[查看示例与 API · 折叠和修正扩展参数](./json.md)
