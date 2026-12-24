# JSON 源码 `json`

## 何时使用

编辑嵌套筛选条件、扩展参数或结构由接口决定的数据。字段值为解析后的 JSON 值。

## 代码演示

### 折叠和修正扩展参数

把指针移入编辑区，右上角出现四个图标。悬停查看「格式化」「只看顶层」「展开至第 2 层」「全部展开」。试着收起 `animation`，再展开并将时长改为 800。

<ManualDemo name="json" title="折叠和修正扩展参数" height="420">

![JSON 源码示例，折叠和修正扩展参数](/images/configuration-types/json.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/json.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `jsonKind` | string | 可选 object 或 array，省略时允许任何合法 JSON 根值 |
| `default` | JSON 值 | 初始化对象或数组时建议直接传原生值 |
| `readOnly` | boolean | 允许折叠与定位，禁止改写和格式化 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

把时长从 500 改成 800 并修复语法错误后，`onChange` 返回以下完整对象。

```json
{
  "extraParams": {
    "locale": "zh-CN",
    "animation": {
      "duration": 800,
      "easing": "linear"
    }
  }
}
```

删掉 `500` 后面的逗号，检查错误提示并跳转到出错位置。无效草稿保留在编辑区，修复后再核对面板下方的值。格式化调整空白，折叠只影响视图。`jsonKind` 为 `object` 时，合法数组也不符合约定。
