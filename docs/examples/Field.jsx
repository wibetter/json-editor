import React, { useState } from 'react'
import JSONEditor from '@wibetter/json-editor'
import { schema2json } from '@wibetter/json-utils'
import '@wibetter/json-editor/lib/index.css'
import schema from './fields/slider.json'

// 替换导入的 JSON 即可试用其他控件。需要已有数据或事件目录时传入 saved 和 options。
export default function Field({ model = schema, saved, options = {} }) {
  const [values, setValues] = useState(() => schema2json(model, saved))
  return (
    <main>
      <JSONEditor schemaData={model} jsonData={values}
        options={{ ...options, cache: false }} onChange={setValues} />
      <pre>{JSON.stringify(values, null, 2)}</pre>
    </main>
  )
}
