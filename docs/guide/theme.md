# 主题品牌色与暗黑模式 {#主题色与暗黑模式}

JSONEditor 和 SchemaEditor 的默认品牌色是蓝色 `#1890ff`。要给单个实例换色，传入 `options.theme`。要让页面里的多个编辑器一起换色，在应用入口调用 `setBrandColor`。

| 目标 | 写法 |
| --- | --- |
| 只改当前编辑器 | `options.theme` 设为 `'#722ed1'` |
| 只让数据面板使用暗黑模式 | `options.darkMode = true` |
| 只让设计器使用暗黑模式 | `<SchemaEditor darkMode />` |
| 当前编辑器使用紫色，主按钮使用绿色 | `options.theme` 设为 `{ brandColor: '#722ed1', primaryButtonColor: '#08754a' }` |
| 统一设置页面上编辑器的品牌色 | `setBrandColor('#08754a')` |
| 让全局主按钮重新跟随品牌色 | `setPrimaryButtonColor(null)` |

## 切换暗黑模式

两个编辑器默认使用浅色。给 JSONEditor 传 `options.darkMode`，给 SchemaEditor 传 `darkMode`。设为 `true` 开启，改回 `false` 关闭。设计器也接受 `options.darkMode`，同时传入时优先使用顶层属性，包括显式的 `false`。

在下面的示例中点击「切换明暗」，再点击「切换品牌色」。试着打开设计器的齿轮或表单弹层，检查选中态和主按钮。切换前修改卡片标题，切换后字段值仍会保留。

<ManualDemo name="Theme" title="设计树和配置面板共用暗色主题" height="705">

![设计树和配置面板共用暗色主题](/images/quick-start/editor-themes.png)

</ManualDemo>

## 设置两个编辑器的品牌色

在[示例工程](/play/examples.zip)中将 `main.jsx` 的导入路径改为 `./Theme.jsx`。模型复用[指标卡的 metric.json](./quick-start.md#第一步-定义模型)。本例把品牌色从紫色改成绿色，同时保持主按钮为绿色。

<<< ../examples/Theme.jsx

### 设置单个 JSONEditor 的品牌色

JSONEditor 读取 `options.theme`。已有布局、上传或缓存选项时保留它们，只更换 `theme`。最简形式是 `options.theme = '#722ed1'`。

### 设置 SchemaEditor 的品牌色

SchemaEditor 可传顶层 `theme`，也接受 `options.theme`。同时传入时顶层属性优先。多个实例可以配置不同主题，移除实例配置后会跟随全局设置。

## 单独设置主按钮颜色

把 `theme` 从字符串换为对象。`brandColor` 用于选中态、操作图标和其他交互反馈，`primaryButtonColor` 用于「保存并关闭」等主按钮。只指定品牌色时，主按钮跟随实例品牌色。

## 设置全局品牌色

在应用入口统一设置。两个包都导出下面的方法，从一个入口调用即可。实例显式指定的主题仍然优先。

```js
import { setBrandColor, setPrimaryButtonColor } from '@wibetter/json-editor'

// 设置全局主色，并按产品规范单独指定主按钮颜色。
setBrandColor('#08754a')
setPrimaryButtonColor('#663399')

// 恢复按钮跟随品牌色时调用这个方法。
export function resetButtonColor() {
  setPrimaryButtonColor(null)
}
```

## 让业务组件跟随品牌色

编辑器主题的作用域包括自身及关联弹层。画布中的[颜色字段](../types/color.md)若保存了 `var(--brand-color)`，请在画布容器中定义同名变量。自定义控件可使用 `var(--je-text, #151b26)` 和 `var(--je-surface, #fff)` 适配明暗。

品牌色需要具体色值，如 `#RGB`、`#RRGGBB`、`rgb(24, 144, 255)` 和 `rgba(24, 144, 255, 0.5)`。生成色阶时忽略透明度。颜色未变化时先检查当前实例有无覆盖，再检查全局设置和颜色格式。
