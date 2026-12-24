import React from 'react'
import { createRoot } from 'react-dom/client'
import Workbench from './Workbench.jsx'
// 示例卡片和操作按钮的样式与在线演示共用。接入自己的画布时可按需替换。
import './demo.css'

// 只创建一个 React 根。将导入路径改为 ./LazyColor.jsx 或 ./SourceView.jsx 即可观察控件首次展示时的按需加载。
createRoot(document.getElementById('root')).render(<Workbench />)
