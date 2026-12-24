import React, { useState } from 'react'
import JSONEditor from '@wibetter/json-editor'
import { schema2json } from '@wibetter/json-utils'
import '@wibetter/json-editor/lib/index.css'
import model from './metric.json'

export default function Panel() {
  // 只在新建卡片时取一次默认值。打开已有卡片可以传 schema2json(model, savedValues)。
  const [values, setValues] = useState(() => schema2json(model))
  return (
    <main>
      <JSONEditor editorKey="sales-1" schemaData={model} jsonData={values}
        options={{ cache: false }} onChange={setValues} />
      {/* 面板中的显隐规则不删除数据，卡片也要按业务开关决定是否显示单位。 */}
      <article>
        <h3>{values.title}</h3>
        <strong>{values.amount}</strong> {values.showUnit && values.unit}
      </article>
      <pre>{JSON.stringify(values, null, 2)}</pre>
    </main>
  )
}
