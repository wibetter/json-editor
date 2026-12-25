<!-- /* 介绍设计器扩展字段的配置方式及其在 JSON 数据中的保存位置，并演示多个控件共用父对象。 */ -->

# 自定义 Schema 示例

以下配置类型由 `index.ts` 随设计器注册。

## event-action 事件配置

[事件插件](./eventAction.ts) 在设计器中保留字段展示和「使用默认动作」开关。事件、上下文变量、目标组件和组件特性动作分别由 JSONEditor 的 `options.events`、`options.variables`、`options.components`、`options.cmpActions` 提供。已有规则放在 `jsonData` 的对应字段中，Demo 使用 `cmpEvent.onEvent`。通用动作可以通过 `registerEventAction` 注册，详见[事件使用手册](../../../../docs/types/events.md)。

## flex-style 内部对齐

将字段绑定到 Flex 容器的样式对象。三行分别修改 `flexDirection`、`justifyContent` 和 `alignItems`，高级配置支持默认值与只读。宿主可通过 `style={{ display: 'flex', ...layout }}` 渲染布局。

## text-style 字体样式

可直接绑定 `title.textStyle`、`legend.textStyle` 或 `chartStyle`。默认展示颜色、字号、字重、行高和字体。点击标题右侧的「更多字体样式」可展开斜体、下划线、删除线和对齐工具，再次点击可收起。通过设计器的「可编辑子项」或 Schema 的 `fields` 数组可裁剪子项。隐藏的属性随原对象保留。

## border 边框样式

新建边框样式使用 `borderMode: "theme"`，方向盘中央可同时编辑四边。四边一致时自动合并为 `{"border":"2px dashed rgb(201,127,127)"}`。单独修改某一边后，分别保存为 `borderTop`、`borderRight`、`borderBottom`、`borderLeft`，可直接用于元素的 `style`。

指定 `borderMode: "chart"` 或省略模式时，控件直接编辑报表对象的 `borderWidth`、`borderType`、`borderColor`。

## border-radius 圆角样式

可绑定到 `column.borderRadius`。统一圆角支持数字或带单位的字符串，切换到独立四角会把当前值复制给四个角。切回统一模式时使用左上角的值。四角对象沿用 `top-left-border-radius`、`top-right-border-radius`、`bottom-right-border-radius`、`bottom-left-border-radius`。

## css-code 自定义样式

使用[自定义样式](../../../../docs/types/css-code.md)单独维护一个样式对象。高级配置中的「默认样式」也使用 CSS 编辑器。输入 `.title { color: red; }` 会把该字段的默认值保存为 `{ ".title": { "color": "red" } }`。

## background-style 背景与阴影样式

| styleMode | 绑定对象 | 编辑内容 |
| --- | --- | --- |
| theme（默认） | 样式对象 | 背景与阴影直接保存为 `{ "background": "#fff", "boxShadow": "none" }`。选择「无阴影」写入 none，清除选择移除 boxShadow。 |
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
        "shadowPanel": {"type": "background-style", "styleMode": "chart", "bindToParent": true},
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
