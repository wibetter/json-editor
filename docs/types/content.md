# 文本与内容

先看组件准备接收什么内容，再选择输入方式。

| 用户要编辑什么 | 推荐控件 | 组件收到的值 |
| --- | --- | --- |
| 指标名、说明、跳转地址 | [单行文本](#单行文本-input)、[多行文本](#多行文本-textarea)、[链接地址](#链接地址-url) | 字符串，多行文本保留换行 |
| 能加粗、分段的公告 | [富文本](#富文本-text-editor) | 排版后的 HTML 字符串 |
| 自己编写的标签或函数 | [HTML 源码](#html-源码-htmlarea)、[JavaScript 源码](#javascript-源码-codearea) | 源码字符串 |
| 结构可变的额外参数 | [JSON 源码](#json-源码-json) | 解析后的对象、数组或其他 JSON 值 |

要上传图片或编辑业务表达式，见[功能配置](./features.md)。下方每个示例都可以复制到[最小示例](./index.md)的 `schema.json` 中试用。

<!--@include: ./index.md#text-->

<!--@include: ./index.md#editors-->
