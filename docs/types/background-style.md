# 背景与阴影 `background-style`

## 何时使用

配置卡片的底色、渐变、背景图和阴影，或为图表、嵌套选择器提供样式。字段值为背景和阴影样式对象。

## 代码演示

### 给指标卡设置底色和阴影

在「卡片背景」中修改纯色，再选择阴影预设。切换到「无阴影」，比较 `background.boxShadow` 的变化。

<ManualDemo name="background-style" title="给指标卡设置底色和阴影" height="595">

![背景与阴影示例，给指标卡设置底色和阴影](/images/configuration-types/background-style.png)

</ManualDemo>

### 选择输出模式

| 模式 | 属性与用法 |
| --- | --- |
| `theme` | 图片地址会包装为 `url("…")`，可把 `background` 和 `boxShadow` 交给容器样式 |
| `chart` | 输出 `backgroundColor`、`shadowColor`、`shadowBlur`、`shadowOffsetX`、`shadowOffsetY`，模糊半径非负，偏移可为负 |
| `custom-css` | 点击「应用 CSS」把规则转为嵌套对象。需要放大编辑和实时写回时，可使用独立的[自定义样式控件](./css-code.md) |

在同一对象中放置 [图表描边](./border.md) 与图表阴影时，两者都指定 `chart` 和 `bindToParent: true`，即可把 `borderWidth`、`shadowBlur` 等并列写入父对象。

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。

<<< ../examples/fields/background-style.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `styleMode` | string | theme、chart、custom-css，默认 theme |
| `default.background` | string | 容器颜色、渐变或图片 CSS |
| `default.boxShadow` | string | 容器阴影 CSS，none 明确关闭 |
| `bindToParent` | boolean | 仅 chart 模式可以写入父对象 |
| `readOnly` | boolean | 只显示当前效果 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

保持原有背景并选择「无阴影」后，`onChange` 返回以下完整对象。

```json
{
  "background": {
    "background": "var(--brand-color-tint)",
    "boxShadow": "none"
  }
}
```

`theme` 用 `background` 表示纯色、渐变或背景图，选「无」删除背景。无阴影写入 `"none"`，清空预设则移除 `boxShadow`。需要图表阴影参数或嵌套 CSS 时按下面的模式说明选择。
