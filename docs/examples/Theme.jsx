import React, { useState } from 'react'
import SchemaEditor from '@wibetter/json-schema-editor'
import JSONEditor from '@wibetter/json-editor'
import { schema2json } from '@wibetter/json-utils'
import '@wibetter/json-editor/lib/index.css'
import '@wibetter/json-schema-editor/lib/index.css'
import initial from './metric.json'

export default function Theme() {
  // 两个编辑器读取同一组外观选项，切换主题时保留模型和字段值。
  const [darkMode, setDark] = useState(false)
  const [brandColor, setBrand] = useState('#6054d8')
  const [model, setModel] = useState(initial)
  const [values, setValues] = useState(() => schema2json(initial))
  const options = { theme: { brandColor, primaryButtonColor: '#08754a' }, darkMode }
  return (
    <main>
      <button onClick={() => setDark(!darkMode)}>切换明暗</button>
      <button onClick={() => setBrand(brandColor === '#6054d8' ? '#08754a' : '#6054d8')}>
        切换品牌色
      </button>
      <SchemaEditor data={model} options={options} onChange={next => {
        setModel(next)
        setValues(prev => schema2json(next, prev))
      }} />
      <JSONEditor schemaData={model} jsonData={values}
        options={{ ...options, cache: false }} onChange={setValues} />
    </main>
  )
}
