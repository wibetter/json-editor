import React from 'react'
import ReactDOM from 'react-dom'
import '../examples/demo.css'

// 单独构建轻量示例，避免普通示例的完整入口提前加载控件。
const root = document.getElementById('root')
const name = new URLSearchParams(location.search).get('demo')
const page = name === 'BasicDesigner'
  ? import('../examples/BasicDesigner.jsx')
  : import('../examples/BasicPanel.jsx')

page.then(({ default: Example }) => ReactDOM.render(<Example />, root))
  .catch(() => { root.textContent = '示例加载失败，请刷新页面重试。' })
