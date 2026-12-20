# 添加自定义配置类型

<script setup>
import GradientPreview from './gradient/Preview.vue'
</script>

给指标卡加一个**渐变配色器**。用户选配色、调方向，卡片立即换背景。下面可以直接操作，先试一下再接入项目。

选「落日」，把滑块拖到 `45°`。对照卡片下方的 `jsonData.gradient`，应该能看到 `{"preset":"sunset","angle":45}`。再换一组颜色，角度仍是 `45°`。

<GradientPreview />

这个例子把数据分成三处。`preset` 只记录配色标识，以后修改颜色表，所有使用这套配色的卡片都会跟着更新。

| 要改什么 | 看哪个位置 | 例子 |
| --- | --- | --- |
| 控件有哪些配色 | `gradient.js` 中的 `presets` | 修改「落日」的颜色 |
| 新建卡片用哪种背景 | `schema.properties.gradient.default` | 设计器中设置默认渐变 |
| 选中卡片用哪种背景 | `jsonData.gradient` | 属性面板中调整角度 |

手写 Schema 的项目完成第 1、2 步即可使用 `gradient-picker`。想让设计器也能选到这个类型，再做第 3 步。第 4 步把两种编辑方式接到同一张卡片上。

## 1. 定义配色和渐变方向

按[快速开始](../guide/quick-start.md#安装)准备 React 项目。把下面的文件放在同一目录，先创建 `gradient.js`。`presets` 存放可选配色，`initial` 给出初始选择，`background()` 将选择转为 CSS 渐变。预览色块和卡片共用这个函数，角度和颜色就能保持一致。

<<< ./gradient/gradient.js

## 2. 在 JSONEditor 中注册控件

新建 `gradient-picker.jsx`。组件从 `jsonStore.readField(keyRoute)` 读取当前选择，缺少值时依次取字段默认值、`initial`。点击配色只改 `preset`，拖动滑块只改 `angle`。每次都将两项合并后写回原路径，避免换色时丢失角度。

```jsx
import React from 'react'
import { registerRenderer } from '@wibetter/json-editor'
import { background, initial, presets } from './gradient'
import './gradient.css'

function GradientPicker({ targetJsonSchema, jsonStore, keyRoute }) {
  const { title, readOnly, default: fallback } = targetJsonSchema
  const value = jsonStore.readField(keyRoute) ?? fallback ?? initial

  function update(patch) {
    if (!readOnly) {
      jsonStore.updateFormValueData(keyRoute, { ...value, ...patch })
    }
  }

  return (
    <div className="gradient-picker" role="group" aria-label={title}>
      <strong>{title}</strong>
      <div className="swatches">
        {presets.map(p => (
          <button key={p.id} type="button" disabled={readOnly}
            aria-pressed={value.preset === p.id}
            onClick={() => update({ preset: p.id })}>
            <span aria-hidden="true"
              style={{ background: background({ preset: p.id, angle: value.angle }) }}>
              {value.preset === p.id ? '✓' : ''}
            </span>
            {p.name}
          </button>
        ))}
      </div>
      <label>
        渐变角度
        <input type="range" min="0" max="360" value={value.angle}
          disabled={readOnly} onChange={e => update({ angle: e.target.valueAsNumber })} />
        <output>{value.angle}°</output>
      </label>
    </div>
  )
}

registerRenderer({ type: 'gradient-picker', component: GradientPicker })
```

新建 `gradient.css`，复制下面的样式。选中框和滑块使用 JSONEditor 的[主题品牌色](../guide/theme.md)。

::: details 展开查看 gradient.css
<<< ./gradient/gradient.css
:::

**检查注册。** 在第一次渲染前导入 `./gradient-picker.jsx`，再把第 4 步的 `card.schema.json` 传给 JSONEditor。看到带有配色按钮和角度滑块的「卡片渐变」，就说明 `registerRenderer` 已生效。`keyRoute` 由编辑器提供，把字段放进分组或数组项也能读写正确位置。

表单和设计器查找类型时会去掉首尾空格并转为小写。`MyPicker` 和 `mypicker` 指向同一类型，Schema 中的原始拼写会保留。`registerRenderer` 和 `registerSchema` 默认保留先注册的同名插件。卸载时分别调用 `unRegisterRenderer('MyPicker')` 和 `schemaRegistry.unregister('MyPicker')`，之后可以重新注册。

### 通过浏览器全局目录加载插件

导入编辑器前，可以在 `window.JSONEditorCustomRenderers` 中按类型名存放 React 组件或 `{ component: MyPicker }`。页面已挂载编辑器时，先调用 `AddJSONCustomRenderer` 登记组件，再发送只包含类型名的通知。

```js
import { AddJSONCustomRenderer } from '@wibetter/json-editor'

AddJSONCustomRenderer('MyPicker', { component: MyPicker })
window.postMessage({
  type: 'json-editor-renderer-register-event',
  jsonRenderer: { type: 'mypicker' },
}, window.location.origin)
```

同一入口的编辑器共用一个消息监听器，最后一个实例卸载时会移除监听器。`unRegisterRenderer` 会同时清除该类型的全局目录条目。插件缺失时，字段显示路径和类型名，原值保留在 `jsonData` 中。插件注册成功后，已打开的表单会自动显示对应控件。

## 3. 在 SchemaEditor 中复用配色器

新建 `gradient-schema.js`，调用 `registerSchema`，让设计器的类型列表出现「渐变配色器」。登记的 `type`、新字段的 `defaultSchema.type` 和编辑默认值的 `propsSchema.properties.default.type` 都使用 `gradient-picker`。这样打开齿轮时也能看到同一套色块和滑块。

```js
import { buildPropsSchema, registerSchema } from '@wibetter/json-schema-editor'
import { initial } from './gradient'

registerSchema({
  type: 'gradient-picker',
  label: '渐变配色器',
  isContainer: false,
  defaultSchema: {
    type: 'gradient-picker', title: '卡片渐变', default: initial
  },
  propsSchema: buildPropsSchema({
    default: { type: 'gradient-picker', title: '默认渐变', default: initial },
    readOnly: { type: 'boolean', title: '只读', default: false }
  })
})
```

- `label` 是设计器类型列表里的名称，`defaultSchema` 是新建字段时的初始定义。
- `isContainer: false` 表示把整组渐变当作一个字段编辑。即使字段值是对象，设计树也无需展开两个子字段。
- `buildPropsSchema` 把默认渐变、只读开关和显隐表达式等通用设置放到齿轮面板中。

## 4. 连接设计器、属性面板和指标卡

将下面的 Schema 保存为 `card.schema.json`。实例通过 `gradient` 这个 key 保存配色，类型名称 `gradient-picker` 只出现在 Schema 中。

```json
{
  "type": "object",
  "properties": {
    "gradient": {
      "type": "gradient-picker",
      "title": "卡片渐变",
      "default": { "preset": "aurora", "angle": 120 }
    }
  },
  "propertyOrder": ["gradient"]
}
```

创建 `App.jsx`，在文件顶部导入两个注册模块，再按[快速开始](../guide/quick-start.md)挂载 `<App />`。`schema2json` 根据默认值初始化数据。设计器更新 `schema`，属性面板更新 `data`。这里用一行成交额展示渐变效果，可以把 `article` 内的内容换成自己的图表。

```jsx
import React, { useState } from 'react'
import JSONEditor from '@wibetter/json-editor'
import JSONSchemaEditor from '@wibetter/json-schema-editor'
import { schema2json } from '@wibetter/json-utils'
import '@wibetter/json-editor/lib/index.css'
import '@wibetter/json-schema-editor/lib/index.css'
import './gradient-picker.jsx'
import './gradient-schema'
import { background } from './gradient'
import initialSchema from './card.schema.json'

export default function App() {
  const [schema, setSchema] = useState(initialSchema)
  const [data, setData] = useState(() => schema2json(initialSchema))

  return (
    <>
      <JSONSchemaEditor data={schema} onChange={setSchema} />
      <JSONEditor schemaData={schema} jsonData={data}
        options={{ cache: false }} onChange={setData} />
      <article style={{
        background: background(data.gradient), color: 'white',
        padding: 24, borderRadius: 12
      }}>
        本月成交额
        <div style={{ fontSize: 32, fontWeight: 700 }}>¥128,640</div>
      </article>
      <pre>{JSON.stringify(data.gradient, null, 2)}</pre>
      <button type="button" onClick={() => setData(schema2json(schema))}>
        恢复默认
      </button>
    </>
  )
}
```

### 试试两种不同的修改

1. 在属性面板选「落日」，角度调到 `45°`。当前卡片立即换色，`data.gradient` 变为 `{"preset":"sunset","angle":45}`。
2. 在设计树中点击「卡片渐变」的齿轮，把「默认渐变」改为「深海」和 `90°`，点「保存并关闭」。这次更新的是 `schema.properties.gradient.default`，当前卡片仍保留「落日」。
3. 点击「恢复默认」，示例会从最新 Schema 重新生成整张卡片的数据。此时配色器和卡片都应显示「深海」和 `90°`。

![在设计器的高级设置中用渐变配色器设置默认背景](/images/configuration-types/gradient-picker.png)

**接入[快速开始的指标卡](../guide/quick-start.md)** 时，将 `gradient` 的字段定义放进外观分组的 `properties`，再把 `"gradient"` 加到同层的 `propertyOrder`。在 `MetricCard.jsx` 导入 `background`，给 `article` 的 `style` 增加 `background: background(style.gradient)`。保存节点时保留最新 props，就能恢复每张卡片自己的配色。

## 新配置类型没有出现时

| 现象 | 检查方法 |
| --- | --- |
| 类型列表里没有「渐变配色器」 | 确认已加载 `gradient-schema.js`，从设计器的同一入口导入 `schemaRegistry`，检查 `schemaRegistry.has('gradient-picker')`。 |
| 表单提示缺少渲染器 | 根据提示中的字段路径核对 `type` 或 `typeOn` 的结果，确认已加载 `gradient-picker.jsx`。使用轻量入口时，编辑器和注册方法都要从对应包的 `esm/basic.mjs` 导入。 |
| 色块能点，卡片没有变 | 检查 `<pre>` 显示的字段值。放进外观分组后，取值路径要从 `data.gradient` 改成 `data.style.gradient`。 |
| 改了默认值，当前卡片还是原来的颜色 | 默认值用于初始化。点击示例里的「恢复默认」会用最新 Schema 重建整张卡片的属性。 |
| 换色后重新打开又变回默认值 | 核对 `keyRoute`，把 `onChange` 返回的整份数据保存到当前实例，重新打开时通过 `jsonData` 传回。 |
