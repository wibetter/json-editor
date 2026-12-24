import React, { useState } from 'react'
import JSONEditor from '@wibetter/json-editor/esm/basic.mjs'
import { schema2json } from '@wibetter/json-utils'

const model = {
  type: 'object', wrapWithPanel: false,
  properties: {
    title: { type: 'input', title: '指标标题', default: '本月成交额' },
    useColor: { type: 'boolean', title: '自定义颜色', default: false },
    // 开关打开后才渲染颜色字段，第一次显示时加载取色控件。
    color: {
      type: 'color', title: '指标颜色',
      default: '#2451aa', onShow: 'useColor'
    }
  },
  propertyOrder: ['title', 'useColor', 'color']
}

export default function BasicPanel() {
  const [values, setValues] = useState(() => schema2json(model))
  return (
    <main>
      <JSONEditor schemaData={model} jsonData={values}
        options={{ cache: false }} onChange={setValues} />
      <pre>{JSON.stringify(values, null, 2)}</pre>
    </main>
  )
}
