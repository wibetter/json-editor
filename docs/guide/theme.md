# 主题品牌色

JSONEditor 和 SchemaEditor 的默认品牌色是蓝色 `#1890ff`。要给单个实例换色，传入 `options.theme`。要让页面里的多个编辑器一起换色，在应用入口调用 `setBrandColor`。

| 目标 | 写法 |
| --- | --- |
| 只改当前编辑器 | `options.theme` 设为 `'#722ed1'` |
| 当前编辑器使用紫色，主按钮使用绿色 | `options.theme` 设为 `{ brandColor: '#722ed1', primaryButtonColor: '#08754a' }` |
| 统一设置页面上编辑器的品牌色 | `setBrandColor('#08754a')` |
| 让全局主按钮重新跟随品牌色 | `setPrimaryButtonColor(null)` |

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

要共用两个编辑器的配置，可以给两者传入同一份 `options={{ theme: color }}`。设计器同时收到顶层 `theme` 和 `options.theme` 时优先使用顶层值。移除实例配置后恢复跟随全局品牌色。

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
