# 数值滑块 `slider`

## 何时使用

在上下限内预览透明度、缩放比例等连续变化。字段值为数字。

## 代码演示

### 预览透明度

拖动滑块到 0.8，观察 `opacity`。示例把最小值设为 0、最大值设为 1，每一步相差 0.1。

<ManualDemo name="slider" title="预览透明度" height="420">

![数值滑块示例，预览透明度](/images/configuration-types/slider.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/slider.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `minimum` | number | 下限，默认 0 |
| `maximum` | number | 上限，默认 100 |
| `step` | number | 正数步长，默认 1 |
| `default` | number | 建议落在范围内，省略时从下限开始 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

将滑块移到 `0.8` 后，`onChange` 返回以下完整对象。

```json
{
  "opacity": 0.8
}
```

`opacity` 可以直接传给 CSS。若界面采用 0 到 100 的百分数，在传给 CSS 前除以 100。需要手工输入精确值时用[数字输入](./number.md)。
