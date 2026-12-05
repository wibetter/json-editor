# 自定义 Schema 示例

## datasource
静态数据源(旧版)

## dynamic-data
动态数据源(旧版)

## event
事件(旧版)

## date-range 日期范围

将 `calendar` 的 Schema 设为 `{ "type": "date-range" }`，一次选择或清空会同时更新该对象的 `rangeStart` 和 `rangeEnd`，并保留其余日历属性。可以通过 `startKey` 和 `endKey` 指定另外两个不同的字段名。

| timeType | 保存格式 |
| --- | --- |
| date（默认） | YYYY-MM-DD |
| date-time | YYYY-MM-DD HH:mm |
| time | HH:mm |

## slider 数值滑块

透明度可以配置为 `{ "type": "slider", "minimum": 0, "maximum": 1, "step": 0.1, "default": 0.5 }`。保存值为 JSON 数字。普通 `number` 输入框的键盘和加减按钮也支持 `step`，可用 `precision` 指定小数位数。

## text-style 字体与文本样式

可直接绑定 `title.textStyle`、`legend.textStyle` 或 `chartStyle`。默认展示 `fontSize`、`fontWeight`、`color`、`textAlign`。通过设计器的「可编辑子项」或 Schema 的 `fields` 数组可追加 `fontFamily`、`lineHeight`，也可裁剪子项。隐藏的属性随原对象保留。

## border 边框

默认的 `borderMode: "chart"` 直接编辑对象的 `borderWidth`、`borderType`、`borderColor`。设为 `"theme"` 时可绑定到容器的 `themeCss.baseControlClassName["border:default"]`，选择单边或同时设置四边，写入 `top-border-width` 等主题属性。

## border-radius 四角圆角

可绑定到 `column.borderRadius`。统一圆角支持数字或带单位的字符串，切换到独立四角会把当前值复制给四个角。切回统一模式时使用左上角的值。四角对象沿用 `top-left-border-radius`、`top-right-border-radius`、`bottom-right-border-radius`、`bottom-left-border-radius`。

## background-shadow 背景与阴影

| styleMode | 绑定对象 | 编辑内容 |
| --- | --- | --- |
| theme（默认） | themeCss | 在默认、悬停、激活状态分别设置纯色、渐变、图片和 CSS 阴影。默认类名为 baseControlClassName，可通过 themeClass 更改。 |
| chart | column、area.style 等 | backgroundColor、shadowColor、shadowBlur、shadowOffsetX、shadowOffsetY。偏移可为负值。 |
| custom-css | wrapperCustomStyle | 编辑 CSS 声明和嵌套选择器，点击「应用 CSS」后写回对象。语法错误保留在输入框。 |

### 在同一个报表对象中组合多个控件

为日期范围、报表描边或图表阴影开启「写入同层字段」后，可与其他字段并排配置。例如下面的三个虚拟面板项直接编辑 `column` 里的描边与阴影、以及 `calendar` 里的日期端点；JSON 中只保留报表实际使用的属性。

```json
{
  "type": "object",
  "properties": {
    "column": {
      "type": "object",
      "properties": {
        "strokePanel": {"type": "border", "bindToParent": true},
        "shadowPanel": {"type": "background-shadow", "styleMode": "chart", "bindToParent": true},
        "borderRadius": {"type": "border-radius"}
      }
    },
    "calendar": {
      "type": "object",
      "properties": {
        "datePanel": {"type": "date-range", "bindToParent": true}
      }
    }
  }
}
```
