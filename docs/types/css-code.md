# 自定义样式 `css-code`

## 何时使用

需要在同一个字段中编辑组件和子元素的样式时，可以直接编写 CSS。JSONEditor 把声明和选择器保存为嵌套对象。

- 要调整表单本身，在任意内置字段的高级设置中编辑[字段、标题和内容样式](../guide/schema.md#field-styles)。JSONEditor 会自动应用 Schema 中的 `style`、`titleStyle` 和 `contentStyle`。
- 要让用户编辑业务组件的样式，按下例添加 `type: 'css-code'` 字段。样式对象保存在实例数据中，由业务组件读取和应用。

## 代码演示

### 调整卡片内边距和标题颜色

把 `root` 中的 `padding` 改为 `24px`。将鼠标移入代码区，点击右上角出现的放大按钮，把 `.title` 的 `color` 改为 `#c2410c`。关闭弹窗后，行内编辑区会保留刚才的输入。试着删掉最后一个 `}`，观察错误提示和下方 JSON，补回后继续编辑。

<ManualDemo name="css-code" title="调整卡片内边距和标题颜色" height="550">

![自定义样式编辑器及对应的样式对象](/images/configuration-types/css-code.png)

</ManualDemo>

### 示例 Schema

将完整对象传给 `schemaData`，也可以在[最小示例](./index.md#run)中替换模型文件。在 SchemaEditor 中选择「自定义样式」，点击齿轮可编辑默认样式、输入提示和只读状态。

<<< ../examples/fields/css-code.json

## API

| 配置项 | 类型 | 说明 |
| --- | --- | --- |
| `default` | object | 默认样式。未设置时为 `{}`。已有数据优先，包括已清空的 `{}` |
| `placeholder` | string | 空白时显示的提示。省略时展示 `root` 和 `.title` 的示例，提示内容不会写入数据 |
| `readOnly` | boolean | 设为 `true` 时仍可放大查看，两个编辑区均只读 |

字段标题、显示条件等见[通用字段配置](../guide/schema.md#common)。

## 写回结果

完成上述两次修改后，`onChange` 返回以下完整对象。示例中的 `wrapperCustomStyle` 是字段名，可以按业务需要修改。

```json
{
  "wrapperCustomStyle": {
    "root": { "padding": "24px" },
    ".title": { "color": "#c2410c", "font-weight": "600" }
  }
}
```

- 每次解析成功后自动写回变化。括号未闭合等语法错误只影响当前草稿，JSON 保留上一次有效结果。清空源码写入 `{}`。
- 支持顶层声明、嵌套选择器、带规则块的 `@media` 和 `!important`。属性名保留连字符，声明值保存为字符串。相同层级的同名键取最后一次的值，注释和缩进只保留在编辑草稿中。
- 编辑器只解析样式结构，不校验每个属性值的浏览器兼容性。需要点击按钮才应用 CSS 时，可使用[背景与阴影的 `custom-css` 模式](./background-style.md)。

### 在 React 组件中使用

示例约定 `root` 指卡片自身，`.title` 指标题。下面从 `onChange` 返回的 `values` 中读取这两组声明，并将 `font-weight` 映射到 React 的 `fontWeight`。

```jsx
function Card({ values }) {
  const styles = values.wrapperCustomStyle ?? {}
  const title = styles['.title'] ?? {}
  return (
    <article style={{ padding: styles.root?.padding }}>
      <h3 className="title" style={{ color: title.color, fontWeight: title['font-weight'] }}>
        昨日订单量
      </h3>
    </article>
  )
}
```
