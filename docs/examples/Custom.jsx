import React, { useState } from 'react'
import JSONEditor, { registerRenderer } from '@wibetter/json-editor'
import SchemaEditor, { buildPropsSchema, registerSchema } from '@wibetter/json-schema-editor'
import { schema2json } from '@wibetter/json-utils'
import '@wibetter/json-editor/lib/index.css'
import '@wibetter/json-schema-editor/lib/index.css'
import { background, presets, initial } from './gradient'
import './gradient.css'

// 从当前字段路径读写，保留另一个属性。对象组与数组行都使用调用方给出的真实路径。
function GradientPicker({ jsonStore, targetJsonSchema, keyRoute }) {
  const { title, readOnly } = targetJsonSchema
  const value = jsonStore.readField(keyRoute) ?? targetJsonSchema.default ?? initial
  function update(change) {
    if (!readOnly) jsonStore.updateFormValueData(keyRoute, { ...value, ...change })
  }
  return <div className="gradient-picker" role="group" aria-label={title}>
    <strong>{title}</strong>
    <div className="swatches">
      {presets.map(p => <button type="button" key={p.id} disabled={readOnly}
        aria-pressed={p.id === value.preset} onClick={() => update({ preset: p.id })}>
        <span style={{ background: background({ ...value, preset: p.id }) }}>
          {p.id === value.preset && '✓'}
        </span>{p.name}
      </button>)}
    </div>
    <label>渐变角度 {value.angle}°
      <input type="range" min="0" max="360" value={value.angle} disabled={readOnly}
        onChange={e => update({ angle: e.target.valueAsNumber })} />
    </label>
  </div>
}

// 首次挂载之前注册两端。高级设置复用相同的选择器来编辑模型默认值。
const type = 'gradient-picker'
registerRenderer({ type, component: GradientPicker })
const field = { type, title: '卡片渐变', default: initial }
registerSchema({
  type, label: '渐变配色器', isContainer: false, defaultSchema: field,
  propsSchema: buildPropsSchema({
    default: { ...field, title: '默认渐变' },
    readOnly: { type: 'boolean', title: '只读', default: false }
  })
})

// 保留已选实例的配色。修改模型默认值后，用新建按钮查看下一张卡片的初值。
export default function Custom() {
  const [model, setModel] = useState({
    type: 'object', properties: { gradient: field }, propertyOrder: ['gradient']
  })
  const [data, setData] = useState(() => schema2json(model))
  return <main>
    <SchemaEditor data={model} onChange={setModel} />
    <button onClick={() => setData(schema2json(model))}>新建卡片</button>
    <JSONEditor schemaData={model} jsonData={data} options={{ cache: false }} onChange={setData} />
    <article style={{ background: background(data.gradient), padding: 24, color: 'white' }}>
      本月成交额　12,800 元
    </article>
  </main>
}
