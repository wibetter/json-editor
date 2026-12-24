import React, { useState } from 'react'
import JSONSchemaEditor from '@wibetter/json-schema-editor/esm/basic.mjs'
import initial from './metric.json'

export default function BasicDesigner() {
  const [model, setModel] = useState(initial)
  const [showSource, setShowSource] = useState(false)
  return (
    <main>
      <button type="button" onClick={() => setShowSource(!showSource)}>
        {showSource ? '返回设计树' : '查看 Schema 源码'}
      </button>
      {/* 设计树和只读源码共用一份模型，首次切换时才加载源码视图。 */}
      <JSONSchemaEditor data={model} onChange={setModel}
        jsonView={showSource} jsonViewReadOnly />
    </main>
  )
}
