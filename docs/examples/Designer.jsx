import React, { useState } from 'react'
import SchemaEditor from '@wibetter/json-schema-editor'
import '@wibetter/json-editor/lib/index.css'
import '@wibetter/json-schema-editor/lib/index.css'
import initial from './metric.json'

export default function Designer() {
  // 三种视图共享一份模型。切换视图时保留设计树里已经提交的变更。
  const [model, setModel] = useState(initial)
  const [mode, setMode] = useState('设计')
  return (
    <main>
      {['设计', '查看源码', '编辑源码'].map(label => (
        <button key={label} type="button" aria-pressed={mode === label}
          onClick={() => setMode(label)}>{label}</button>
      ))}
      <SchemaEditor data={model} onChange={setModel}
        jsonView={mode !== '设计'} jsonViewReadOnly={mode !== '编辑源码'} />
      {/* 直接查看 onChange 返回的完整对象，保存时将它交给应用的模型仓库。 */}
      <details>
        <summary>查看当前 Schema</summary>
        <pre>{JSON.stringify(model, null, 2)}</pre>
      </details>
    </main>
  )
}
