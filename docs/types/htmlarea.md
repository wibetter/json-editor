# HTML 源码 `htmlarea`

## 何时使用

维护由业务组件解析的 HTML 片段，例如空状态模板。字段值为 HTML 源码字符串。

## 代码演示

### 编写空状态模板

将标题里的「暂无数据」改为「本月暂无成交」，移开焦点后检查 `emptyTemplate` 的标签、换行和文字。

<ManualDemo name="htmlarea" title="编写空状态模板" height="420">

![HTML 源码示例，编写空状态模板](/images/configuration-types/htmlarea.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/htmlarea.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `default` | string | 原始标签和文字 |
| `readOnly` | boolean | 仅查看源码 |
| `title` | string | 标明模板用途 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

提交新标题后，`onChange` 返回以下完整对象。

```json
{
  "emptyTemplate": "<section>\n  <h3>本月暂无成交</h3>\n  <p>请修改查询时间后重试。</p>\n</section>"
}
```

编辑器保存 HTML 源码。模板中的变量由应用填充，展示之前由应用校验允许的标签和属性。给内容运营人员排版时也可选[富文本](./text-editor.md)。
