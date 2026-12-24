# 链接地址 `url`

## 何时使用

给卡片配置详情页、站内路由或带变量的跳转地址。字段值为原始地址字符串。

## 代码演示

### 设置卡片详情页

把查询参数 `range=month` 改成 `range=week`，按回车。查看 `detailsUrl` 中保留的完整地址。

<ManualDemo name="url" title="设置卡片详情页" height="420">

![链接地址示例，设置卡片详情页](/images/configuration-types/url.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/url.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `placeholder` | string | 如 https://example.org/reports/sales |
| `default` | string | 初始原文，保留查询参数和片段 |
| `isRequired` | boolean | 向输入框传递必填标记 |
| `readOnly` | boolean | 禁止编辑地址 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

将查询参数改为 `range=week` 后，`onChange` 返回以下完整对象。

```json
{
  "detailsUrl": "https://example.org/reports/sales?range=week"
}
```

控件保存文本。相对路径的解析、变量替换和点击跳转由业务组件处理。需要同时配置请求头和方法时使用[接口配置](./api.md)。
