# 图片上传 `input-image`

## 何时使用

给商品或卡片上传一张封面图，读取服务端返回的图片地址。字段值为图片 URL 字符串。

## 代码演示

### 回显已保存的卡片封面

在线和离线示例只读，使用打包的指标卡图片。实际接入时把 `uploadAction` 替换为业务地址，选择 JPG 或 PNG，检查 `cover` 中的 URL。

<ManualDemo name="input-image" title="回显已保存的卡片封面" height="420">

![图片上传示例，回显已保存的卡片封面](/images/configuration-types/input-image.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/input-image.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `uploadAction` | string | 接收 multipart 文件的业务接口 |
| `accept` | string | 可选文件类型，默认 .jpeg,.jpg,.png |
| `uploadMethod` | string | 默认 POST |
| `multiple` | boolean | 开启后读取 `maxCount` 作为列表上限 |
| `maxCount` | number | 默认 1。上传成功后当前控件只写入一个 URL |
| `listType` | string | 缩略图列表样式，默认 picture-card |
| `readOnly` | boolean | 只显示已保存图片 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

示例启动时把下方对象作为 `jsonData` 回显。修改后，在 `onChange` 返回的完整对象中查看 `cover`。

```json
{
  "cover": "./cover.png"
}
```

上传使用带凭据的 multipart 请求，文件字段为 `file`。服务端成功响应应为 `{"url":"/uploads/poster.png"}`。仅读取顶层非空 `url`，移除后写入 `""`。字段配置优先于 `options.uploadAction`、`options.uploadAccept` 和 `options.uploadMethod`。
