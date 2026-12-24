# 接口配置 `api`

## 何时使用

为报表配置请求方法、地址、请求头、参数和缓存，交给宿主执行。字段值为请求配置对象。

## 代码演示

### 预览指标查询请求

点整行，或聚焦后按 Enter、空格。打开「请求预览」，查看方法、路径、缓存和参数类型。试着在请求头中新建 `accept`，再点确认。

<ManualDemo name="api" title="预览指标查询请求" height="740">

![接口配置示例，预览指标查询请求](/images/configuration-types/api.png)

</ManualDemo>

### 请求结构与重复键

![请求配置弹窗中展开的脱敏预览与请求头参数](/images/configuration-types/api-view.png)

- 方法保存为小写，如 `get`、`post`。数据格式可选 `json`、`form-data`、`form`。
- 请求头保存文本。新填的参数值会尝试按 JSON 解析，例如 `1` 得到数字，`true` 得到布尔值。空的请求头或参数对象会省略。
- 缓存开启时默认 3000 毫秒，关闭时省略 `cache`。应用读取配置后自行处理请求和缓存。

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/api.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `tabTitles.basic` | string | 基础页签标题，默认「接口设置」 |
| `tabTitles.http` | string | 请求头与参数页签标题，默认「HTTP配置」 |
| `properties.url` | 对象 | 支持 title、placeholder 和 isRequired |
| `properties.method` | 对象 | 通过 `title` 和 `isRequired` 设置请求方法的标题与必填状态，默认必填 |
| `properties.headers` | 对象 | 用 `title` 自定义请求头列表标题 |
| `properties.data` | 对象 | 通过 `title` 和 `description` 指定参数标题和说明 |
| `properties.dataType` | 对象 | 数据格式标题和说明 |
| `properties.cache` | 对象 | 缓存开关的标题 |
| `properties.cacheTime` | 对象 | 缓存时长的标题和说明 |
| `readOnly` | boolean | 仅查看配置和本地预览 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

示例启动时把下方对象作为 `jsonData` 回显。修改后，在 `onChange` 返回的完整对象中查看 `metricsApi`。

```json
{
  "metricsApi": {
    "url": "/api/metrics",
    "method": "get",
    "dataType": "json",
    "headers": {
      "Accept": "application/json"
    },
    "data": {
      "page": 1
    },
    "cache": 3000
  }
}
```

请求头去除首尾空格后忽略大小写，参数名区分大小写。重复项会被标记，确认时定位到冲突行。预览隐藏地址里的查询、片段和用户信息，参数和请求头只显示键与类型。预览不发请求，保存的数据仍包含原值。
