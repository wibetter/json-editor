# 主题色与暗黑模式

JSONEditor 和 SchemaEditor 的默认品牌色是蓝色 `#1890ff`。要给单个实例换色，传入 `options.theme`。要让页面里的多个编辑器一起换色，在应用入口调用 `setBrandColor`。

| 目标 | 写法 |
| --- | --- |
| 只改当前编辑器 | `options.theme` 设为 `'#722ed1'` |
| 只让数据面板使用暗黑模式 | `options.darkMode = true` |
| 只让设计器使用暗黑模式 | `<JSONSchemaEditor darkMode />` |
| 当前编辑器使用紫色，主按钮使用绿色 | `options.theme` 设为 `{ brandColor: '#722ed1', primaryButtonColor: '#08754a' }` |
| 统一设置页面上编辑器的品牌色 | `setBrandColor('#08754a')` |
| 让全局主按钮重新跟随品牌色 | `setPrimaryButtonColor(null)` |

## 切换暗黑模式

两个编辑器默认使用浅色。给 JSONEditor 传 `options.darkMode`，给 SchemaEditor 传 `darkMode`。设为 `true` 开启，改回 `false` 关闭。设计器也接受 `options.darkMode`，同时传入时优先使用顶层属性，包括显式的 `false`。

下面的例子用一个开关同步两个面板。要让它们独立切换，可以分别维护两个布尔值。在 Demo 的设置中，两个编辑器各有一个「暗黑模式」开关。

```jsx
import React, { useState } from 'react'
import JSONEditor from '@wibetter/json-editor'
import JSONSchemaEditor from '@wibetter/json-schema-editor'
import '@wibetter/json-editor/lib/index.css'
import '@wibetter/json-schema-editor/lib/index.css'

export default function Panels({ schema, jsonData, onSchemaChange, onChange }) {
  const [darkMode, setDarkMode] = useState(false)
  const theme = { brandColor: '#6856ef', primaryButtonColor: '#08754a' }
  return (
    <>
      <label>
        <input type="checkbox" checked={darkMode}
          onChange={event => setDarkMode(event.target.checked)} />
        暗黑模式
      </label>
      <JSONSchemaEditor data={schema} onChange={onSchemaChange}
        theme={theme} darkMode={darkMode} />
      <JSONEditor schemaData={schema} jsonData={jsonData} onChange={onChange}
        options={{ theme, darkMode, viewStyle: 'tabs', tabType: 'floating' }} />
    </>
  )
}
```

开关只影响当前编辑器、源码视图及其弹层。宿主页面、画布和其他实例仍使用各自的配色。深色品牌色在暗底上难以辨认时，文字和图标会使用较亮的色阶。品牌色本身和字段中保存的 `var(--brand-color)` 等引用保持不变。

下图的四个 JSONEditor 分别将[悬浮按钮](./quick-start.md#使用悬浮按钮切换分组)放在上、下、左、右四个位置。底部的 SchemaEditor 单独使用绿色主题和暗黑模式。

![同页展示浅色和暗色数据面板，底部为绿色主题的暗色设计器](/images/quick-start/editor-themes.png)

如果自定义渲染器或 Schema 的 `style` 写死了背景和文字颜色，需要自行适配。自定义控件可以在样式中使用 `color: var(--je-text, #151b26)` 和 `background: var(--je-surface, #fff)`，让浅色使用回退值，暗色使用实例的配色。

## 设置单个 JSONEditor 的品牌色

把下例保存为 `ConfigPanel.jsx`，沿用项目已有的 `schemaData`、`jsonData` 和 `onChange`。只需要在 `options` 中增加 `theme`。如果已经设置了布局或缓存选项，请一并保留。

```jsx
import React from 'react'
import JSONEditor from '@wibetter/json-editor'
import '@wibetter/json-editor/lib/index.css'

export default function ConfigPanel({ schemaData, jsonData, onChange }) {
  return (
    <JSONEditor
      schemaData={schemaData}
      jsonData={jsonData}
      onChange={onChange}
      options={{ theme: '#722ed1' }}
    />
  )
}
```

在同一页放两个编辑器，只给其中一个传入紫色主题。打开下拉框或取色面板，检查弹层是否也使用紫色。运行时更新 `theme` 就能切换配色，移除它后该实例恢复跟随全局设置。

## 设置 SchemaEditor 的品牌色

在设计器上可以直接传 `theme`。运行时更新它，设计树操作图标、下拉框、高级设置弹窗及内嵌表单会一起换色。下面的按钮可以在紫色和绿色之间切换。

```jsx
import React, { useState } from 'react'
import JSONSchemaEditor from '@wibetter/json-schema-editor'
import '@wibetter/json-schema-editor/lib/index.css'
import '@wibetter/json-editor/lib/index.css'

export default function Designer({ schema, onChange }) {
  const [color, setColor] = useState('#722ed1')
  return (
    <>
      <button type="button" onClick={() => setColor(color === '#722ed1' ? '#08754a' : '#722ed1')}>
        切换主题色
      </button>
      <JSONSchemaEditor data={schema} onChange={onChange} theme={color} />
    </>
  )
}
```

要共用两个编辑器的配置，可以给两者传入同一个 `options` 对象，例如 `const options = { theme: color }`。设计器同时收到顶层 `theme` 和 `options.theme` 时优先使用顶层值。移除实例配置后恢复跟随全局品牌色。

## 单独设置主按钮颜色

需要把主按钮从紫色改为绿色时，把 `theme` 从字符串换成对象，分别填写两个色值。设计器上的 `theme` 也支持这个对象，例如「保存并关闭」会使用 `primaryButtonColor`。

```jsx
<JSONEditor
  schemaData={schemaData}
  jsonData={jsonData}
  onChange={onChange}
  options={{ theme: { brandColor: '#722ed1', primaryButtonColor: '#08754a' } }}
/>
```

只设置 `primaryButtonColor` 时，其余控件沿用全局品牌色。只设置 `brandColor` 时，主按钮跟随该实例的品牌色。要取消当前实例的按钮覆盖，移除 `primaryButtonColor`。

## 设置全局品牌色

在应用启动时或切换主题时调用下面的方法。两个包都导出这两个方法，从任意一个包调用一次即可。第一行调用会更新所有跟随全局品牌色的编辑器，已挂载的实例也会更新。仅在需要独立按钮色时调用第二个方法。

```js
import { setBrandColor, setPrimaryButtonColor } from '@wibetter/json-editor'
import '@wibetter/json-editor/lib/index.css'

setBrandColor('#08754a')
setPrimaryButtonColor('#663399')
```

已指定全局按钮色时，后续调用 `setBrandColor` 会保留按钮色。运行 `setPrimaryButtonColor(null)` 后，按钮恢复跟随全局品牌色。

**颜色没有变化时**，先检查当前实例有没有自己的 `theme`，再核对传入格式。实例和全局设置都支持 `#RGB`、`#RRGGBB`、`rgb(24, 144, 255)` 和 `rgba(24, 144, 255, 0.5)`。生成色阶时忽略透明度。这里需要具体色值，颜色名称和 CSS 变量无法用来生成色阶。
