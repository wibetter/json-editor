import React, { useState } from 'react'
import JSONEditor, { evalExpression } from '@wibetter/json-editor'
import { schema2json } from '@wibetter/json-utils'
import '@wibetter/json-editor/lib/index.css'

// 三种联动分别决定提示语是否出现、备注用哪种控件、金额如何计算。
const model = {
  type: 'object', wrapWithPanel: false,
  properties: {
    price: { type: 'number', title: '单价', default: 80 },
    count: { type: 'number', title: '数量', default: 3 },
    rule: { type: 'input-formula', title: '金额公式', default: 'price * count' },
    total: { type: 'number', title: '金额', readOnly: true },
    note: { type: 'input', title: '优惠说明', default: '满 200 包邮', onShow: 'total >= 200' },
    detailed: { type: 'boolean', title: '多行备注', default: false },
    memo: { type: 'input', title: '订单备注', typeOn: "detailed ? 'textarea' : 'input'" }
  },
  propertyOrder: ['price', 'count', 'rule', 'total', 'note', 'detailed', 'memo']
}

// 只开放两个输入变量。计算失败置空，保留合法的金额 0。
function calculate(next) {
  const { price, count, rule } = next
  const amount = evalExpression(rule, { price, count })
  return { ...next, total: Number.isFinite(amount) ? amount : null }
}

export default function Linkage() {
  const [data, setData] = useState(() => calculate(schema2json(model)))
  return (
    <main>
      <JSONEditor schemaData={model} jsonData={data}
        options={{ cache: false, formulaVariables: [
          { label: '单价', value: 'price' }, { label: '数量', value: 'count' }
        ] }}
        onChange={next => setData(calculate(next))} />
      <p>应付金额 {data.total ?? '请检查公式'} {data.total >= 200 && data.note}</p>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </main>
  )
}
