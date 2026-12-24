import React from 'react'
import { createRoot } from 'react-dom/client'
import Workbench from './Workbench.jsx'
// 示例卡片和操作按钮的样式与在线演示共用。接入自己的画布时可按需替换。
import './demo.css'

// 将设计器、配置面板与指标卡预览挂载到同一个 React 根节点。
createRoot(document.getElementById('root')).render(<Workbench />)
