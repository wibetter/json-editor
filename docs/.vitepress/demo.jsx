// 独立页面加载 React，避免设计树、弹层和 Ace 的全局样式影响 VitePress 正文。
import React from 'react'
import ReactDOM from 'react-dom'
import LazyColor from '../examples/LazyColor'
import SourceView from '../examples/SourceView'
import Panel from '../examples/Panel'
import Designer from '../examples/Designer'
import Workbench from '../examples/Workbench'
import Theme from '../examples/Theme'
import Linkage from '../examples/Linkage'
import Field from '../examples/Field'
import saved from '../examples/saved.json'
import events from '../examples/events.json'
import '../examples/demo.css'

// 只从构建时打包的样例中选取。插件示例独立注册，避免污染其他示例的类型目录。
const fields = __MANUAL_FIELDS__
const pages = { Panel, Designer, Workbench, Theme, Linkage, LazyColor, SourceView }
const name = new URLSearchParams(location.search).get('demo') || 'Workbench'
const root = document.getElementById('root')
if (name === 'Custom') pages.Custom = require('../examples/Custom').default
if (Object.hasOwn(pages, name)) {
  ReactDOM.render(React.createElement(pages[name]), root)
} else if (Object.hasOwn(fields, name)) {
  const model = fields[name]
  // 文档站只演示图片回显，不接收访客的文件。下载的字段定义保留实际上传接口配置。
  if (name === 'input-image') model.properties.cover.readOnly = true
  const options = name === 'event-action' ? events : {}
  ReactDOM.render(<Field model={model} saved={saved[name]} options={options} />, root)
} else {
  root.textContent = '没有这个示例，请从使用手册重新打开。'
}
