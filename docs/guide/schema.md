# 字段配置与数据结构 {#在设计器中开放组件属性}

给[快速开始](./quick-start.md)的指标卡增加一行说明。这个示例已经预留 `values.caption` 的显示位置。只要在模型根级增加一个 `textarea` 字段，表单和卡片就能一起显示说明。

## 在组件设计器中添加说明

1. 在「设计组件模型」找到 `title` 行，点击加号插入同级字段。输入 `caption` 作为字段名，选择「多行文本」，标题填「指标说明」。
2. 在齿轮里填写默认值「数据每日更新」，点「保存并关闭」。在「查看模型与实例数据」中核对 `model.properties.caption`。
3. 在下方配置面板将说明改成「每小时更新」，移开焦点。卡片下方出现这行文字，`values.caption` 同步更新。
4. 点「保存设计」，重新加载，确认自定义说明仍然存在。

用源码编辑时，把下面的定义放在 `properties.caption`，并将 `"caption"` 加入同层 `propertyOrder`。只修改 `title` 可以更换面板上的显示文案，修改键名会改变组件取值路径。

```json
{
  "type": "textarea",
  "title": "指标说明",
  "default": "数据每日更新",
  "placeholder": "填写指标口径或更新时间"
}
```

<span id="schema-字段契约"></span>

## 通用字段配置 {#common}

| 想控制什么 | 使用的字段 | 填写建议 |
| --- | --- | --- |
| 用哪个控件 | `type` | 说明文字选 `textarea`。先对照[配置类型参考](../types/index.md)核对控件写入的值能否被组件直接使用。 |
| 子字段和排列顺序 | `properties`、`propertyOrder` | 每个同级 key 唯一，每个要显示的字段在顺序数组里出现一次。 |
| 数据读写路径 | `name` | 在高级设置的「name 路径」中填写从根对象开始的路径，例如 `user.profile.title`。用点分隔各级键名，不能包含 `-` 或空路径段。留空时沿用字段原有的层级和 key。 |
| 每一行的结构 | `items` | 在 `array` 上定义一份模板，所有行复用它，各自保存值。 |
| 面板上的文案 | `title`、`description`、`showKey` | 用标题和提示向使用者解释字段，打开 `showKey` 可查看原始 key。 |
| 初始内容和空白提示 | `default`、`placeholder` | 默认值参与初始化，输入提示只在空框中显示。已有值通常优先，包括 `false`、`0` 和空字符串。 |
| 编辑限制 | `readOnly`、`isRequired` | 在支持的控件中开启只读或必填。保存前由应用检查业务规则。 |
| 样式 | `style`、`titleStyle`、`contentStyle` | 在高级设置中用 CSS 调整[字段、标题和内容区](#field-styles)。全局配色参见[主题品牌色](./theme.md)。 |
| 显示条件和编辑方式 | `onShow`、`typeOn` | 用[联动表达式](./linkage.md)读取数据，决定是否显示字段及使用哪个控件。 |

## 设置字段样式 {#field-styles}

在[指标卡示例](./quick-start.md)中，点击 `title` 行的齿轮。所有内置类型的高级设置都有三个 [CSS 编辑器](../types/css-code.md)。可以只改其中一项，也可以组合使用。

| 高级设置 | Schema 属性 | 可以直接粘贴的 CSS |
| --- | --- | --- |
| 字段样式 | `style` | `root { padding: 8px; background: #f5f7fa; }` |
| 标题样式 | `titleStyle` | `.title-text { color: #2451aa; font-weight: 600; }` |
| 内容样式 | `contentStyle` | `input, textarea { border-radius: 8px; }` |

点击「保存并关闭」，在下方配置面板查看效果。打开「查看模型与实例数据」，可以看到样式保存在 `model.properties.title` 中，`values.title` 仍然是指标标题字符串。也可以直接把下面的字段定义写入模型。

```json
{
  "type": "input",
  "title": "指标标题",
  "default": "本月成交额",
  "style": { "root": { "padding": "8px", "background": "#f5f7fa" } },
  "titleStyle": { ".title-text": { "color": "#2451aa", "font-weight": "600" } },
  "contentStyle": { "input, textarea": { "border-radius": "8px" } }
}
```

JSONEditor 会把每组样式限制在对应区域内。直接写 `padding: 8px;` 或用 `root { padding: 8px; }` 都能设置区域本身。用 `&:hover` 设置当前区域的悬停样式，用 `input:focus` 选中区域内获得焦点的输入框。对象和数组的内容区包含子字段，使用后代选择器时也会匹配这些子字段。

支持 CSS 变量、`!important`、`@media`、`@supports` 和 `@container`。全局规则和从当前区域跳到相邻字段的选择器会被忽略。已有的平铺对象（如 `titleStyle: { fontWeight: 600 }`）仍可使用。清空某个编辑器会将对应属性写为 `{}`，移除该区域的自定义样式。

## 层级、排序与源码

用 `object` 把一组相关字段放在同一层。比如「内容」里有标题、数值和说明。拖动「说明」改变顺序时，只需要修改该组的 `propertyOrder`。默认情况下，移入另一组会改变取值路径。

要让「内容」分组下的 `caption` 始终编辑 `user.profile.title`，给它设置 `name: 'user.profile.title'`。移动分组后仍读写同一个值。对象和数组设置了 `name` 时，普通子项沿用该路径，另设 `name` 的子项从根对象重新定位。数组行内相同的 `name` 会指向同一份数据。

用 `array` 表示数量可变的条目。设计器里只需定义一次 `items`，页面搭建者在属性面板里增删实际条目。见[图表系列示例](../types/array.md)。

内部路径用连字符分隔层级。`series-0-label` 对应 `props.series[0].label`，字段名建议用 `maxValue` 这样的写法。需要批量核对字段和顺序时，按[源码编辑步骤](./schema-editor.md#查看与编辑源码)切换到可编辑的 JSON 视图。

## 核对模型与实例

| 修改 | 影响 | 处理方式 |
| --- | --- | --- |
| 给 `amount` 换一个标题 | 面板文案 | 实例继续使用 `amount` |
| 将 `caption` 的默认值换成「每小时更新」 | 新实例的初值 | 已保存的说明仍优先。需要重置时由应用用新模型重新初始化 |
| 将 `caption` 移入 `content` | 保存路径 | 把旧值迁移到 `content.caption`，同步修改显示代码和表达式 |
| 把单选改为多选 | 值从单项变为数组 | 同时调整 `default`、已有数据和组件取值代码 |
