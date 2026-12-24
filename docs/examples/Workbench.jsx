import React, { useState } from 'react'
import SchemaEditor from '@wibetter/json-schema-editor'
import JSONEditor from '@wibetter/json-editor'
import { schema2json } from '@wibetter/json-utils'
import '@wibetter/json-editor/lib/index.css'
import '@wibetter/json-schema-editor/lib/index.css'
import initial from './metric.json'

const storageKey = 'manual:metric-card:v1'

// 存储不可用或旧记录损坏时仍可从示例开始。只读取本示例拥有的键。
function load() {
  const fresh = { model: initial, values: schema2json(initial) }
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey))
    if (!saved?.model?.properties) return fresh
    return { model: saved.model, values: schema2json(saved.model, saved.values) }
  } catch {
    return fresh
  }
}

export default function Workbench() {
  const [card, setCard] = useState(load)
  const [message, setMessage] = useState('')
  const { model, values } = card

  // 模型变更时保留路径和类型仍匹配的值，为新增字段补默认值。
  function changeModel(next) {
    setCard(prev => ({ model: next, values: schema2json(next, prev.values) }))
    setMessage('')
  }

  // 一起保存模型和实例。业务项目可将这一步替换为自己的保存接口。
  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(card))
      setMessage('已保存，刷新页面可恢复')
    } catch {
      setMessage('无法写入本地存储，请检查浏览器设置')
    }
  }

  return (
    <main>
      <h2>设计组件模型</h2>
      <SchemaEditor data={model} onChange={changeModel} />
      <h2>编辑当前卡片</h2>
      <JSONEditor editorKey="manual-metric" schemaData={model} jsonData={values}
        options={{ cache: false }}
        onChange={next => { setCard(prev => ({ ...prev, values: next })); setMessage('') }} />
      {/* 业务组件负责呈现真实效果。新增 caption 字段后即可在这里看到说明。 */}
      <article>
        <h3>{values.title}</h3>
        <strong>{values.amount}</strong> {values.showUnit && values.unit}
        {values.caption && <p>{values.caption}</p>}
      </article>
      <button type="button" onClick={save}>保存设计</button>
      <button type="button" onClick={() => setCard(load())}>重新加载</button>
      <span role="status">{message}</span>
      <details><summary>查看模型与实例数据</summary>
        <pre>{JSON.stringify(card, null, 2)}</pre>
      </details>
    </main>
  )
}
