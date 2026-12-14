# 主题品牌色

JSONEditor 的默认品牌色为 `#1890ff`。在[在线 Demo](https://wibetter.github.io/json-editor/online-demo/7.1.0/index.html) 的「JSONEditor 配置（右）→ 主题色」中选择预设色或自定义颜色，即可预览表单控件和弹层的配色。

## 设置单个 JSONEditor 的品牌色

将颜色字符串传给 `options.theme`。下例把当前编辑器的品牌色设为紫色，主按钮默认跟随该颜色。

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

同一页的多个 JSONEditor 可以分别设置 `options.theme`。更新这个值即可切换当前编辑器及其弹层的主题，移除它后恢复跟随全局设置。

## 单独设置主按钮颜色

要让编辑器使用紫色、主按钮使用绿色，可以将上例中的 `options.theme` 改为对象。

```jsx
<JSONEditor
  schemaData={schemaData}
  jsonData={jsonData}
  onChange={onChange}
  options={{ theme: { brandColor: '#722ed1', primaryButtonColor: '#08754a' } }}
/>
```

只设置 `primaryButtonColor` 时，其他控件仍跟随全局品牌色。只设置 `brandColor` 时，主按钮跟随当前实例的品牌色。

## 设置全局品牌色

在应用启动或切换主题时调用 `setBrandColor`。未单独设置品牌色的 JSONEditor 会同步更新，包括已经挂载的实例。

```js
import { setBrandColor, setPrimaryButtonColor } from '@wibetter/json-editor'
import '@wibetter/json-editor/lib/index.css'

setBrandColor('#08754a')
setPrimaryButtonColor('#663399')
```

单独设置全局主按钮颜色后，再次调用 `setBrandColor` 会保留按钮配色。调用 `setPrimaryButtonColor(null)` 可让主按钮重新跟随全局品牌色。

实例和全局设置均支持 `#RGB`、`#RRGGBB`、`rgb(24, 144, 255)` 和 `rgba(24, 144, 255, 0.5)`。生成主题色阶时忽略透明度。请传入具体色值，颜色名称和 CSS 变量引用无法用于生成色阶。
