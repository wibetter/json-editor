# 添加自定义配置类型

<script setup>
import GradientPreview from './gradient/Preview.vue'
</script>

给指标卡做一个**渐变配色器**。选一组颜色，再拖动滑块调整渐变方向。设计器可以用它设置默认背景，页面搭建者也能用它为每张卡片单独配色。

试试选中「落日」，把角度调到 `45°`。观察卡片背景和下方的 `jsonData.gradient` 如何变化。

<GradientPreview />

这个控件的类型叫 `gradient-picker`。一次选择会写入一个对象，例如 `{"preset":"sunset","angle":45}`。`preset` 是配色标识，`angle` 是角度。把颜色表放在代码里，以后调整「落日」的色值，使用这套配色的卡片就能一起更新。

## 1. 定义配色和渐变方向

按[快速开始](../guide/quick-start.md#安装)准备 React 项目，将本例的文件放在同一目录。先创建 `gradient.js`。让控件和指标卡共用 `background()`，保证属性面板里的色块与画布上的渐变方向一致。

<<< ./gradient/gradient.js

## 2. 在 JSONEditor 中注册控件

新建 `gradient-picker.jsx`。通过 `jsonStore.readField(keyRoute)` 读取当前字段，用 `updateFormValueData` 写回同一路径。选配色时只改 `preset`，调角度时只改 `angle`，两次操作都保留另一项。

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

`keyRoute` 由编辑器根据字段位置传入。同一个控件放进「外观」分组或某个数组项时，无需改动读写逻辑。手写 Schema 的项目只需加载这个渲染器，就可以使用新类型。

## 3. 在 SchemaEditor 中复用配色器

新建 `gradient-schema.js`，用相同的 `type` 调用 `registerSchema`。把高级设置里的 `default` 也声明成 `gradient-picker`，设计者就能直接挑选默认渐变。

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

创建 `App.jsx`，在首次渲染前加载两个注册模块。挂载 `<App />` 后，`schema2json` 根据默认值初始化卡片，两个编辑器再分别更新 Schema 和实例数据。下面的 React 示例将卡片简化为成交额与渐变背景，页首预览中的折线图可以换成自己的业务组件。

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
      <JSONEditor schemaData={schema} jsonData={data} onChange={setData} />
      <article style={{
        background: background(data.gradient), color: 'white',
        padding: 24, borderRadius: 12
      }}>
        本月成交额
        <div style={{ fontSize: 32, fontWeight: 700 }}>¥128,640</div>
      </article>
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

接入[快速开始的指标卡](../guide/quick-start.md)时，可将 `gradient` 加到「外观」分组的 `properties` 和 `propertyOrder` 中，给 `MetricCard` 的 `article` 设置 `background: background(style.gradient)`。宿主保存节点时一并保存更新后的 props，即可恢复每张卡片的配色。

## 新配置类型没有出现时

| 现象 | 检查方法 |
| --- | --- |
| 类型列表里没有「渐变配色器」 | 确认已加载 `gradient-schema.js`，从设计器的同一入口导入 `schemaRegistry`，检查 `schemaRegistry.has('gradient-picker')`。 |
| 表单显示普通输入框 | 确认已加载 `gradient-picker.jsx`，并检查两处注册和字段定义中的 `type` 是否一致。使用轻量入口时，编辑器和注册方法都要从对应包的 `esm/basic.mjs` 导入。 |
| 换色后重新打开又变回默认值 | 检查写入的 `keyRoute`，将 JSONEditor 的 `onChange` 返回值保存到当前实例，再通过 `jsonData` 传回。 |
