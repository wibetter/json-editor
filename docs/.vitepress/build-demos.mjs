// 交互页与正文共用同一套 React 示例和 JSON。按需打开独立页面，浏览指南时无需加载编辑器包。
import { build } from 'esbuild'
import { zipSync } from 'fflate'
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { basename, join } from 'node:path'

const docs = fileURLToPath(new URL('../', import.meta.url))
const out = join(docs, 'public/play')
const read = path => readFileSync(join(docs, path))
const json = path => JSON.parse(read(path).toString())
const schemas = Object.fromEntries(readdirSync(join(docs, 'examples/fields')).filter(f => f.endsWith('.json'))
  .map(file => [file.slice(0, -5), json('examples/fields/' + file)]))
mkdirSync(out, { recursive: true })

// 直接打包工作区已构建的版本，保留第三方许可。示例中的 React 版本跟随仓库。
await build({
  entryPoints: [join(docs, '.vitepress/demo.jsx')], bundle: true, minify: true,
  outfile: join(out, 'demo.js'), legalComments: 'eof',
  define: { __MANUAL_FIELDS__: JSON.stringify(schemas), 'process.env.NODE_ENV': '"production"' }
})
const demoPage = (entry, module = false) => `<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>组件配置面板 · 交互示例</title><link rel="stylesheet" href="./${entry}.css"></head>
<body><div id="root"><p role="status">正在加载交互示例…</p></div>
<script${module ? ' type="module"' : ''} src="./${entry}.js" onerror="document.getElementById('root').textContent='示例加载失败，请刷新页面重试。'"></script></body></html>`
writeFileSync(join(out, 'index.html'), demoPage('demo'))

// 在线页面保留动态 import 分块，切换视图或显示隐藏字段时才请求对应模块。
const basic = {
  entryPoints: [join(docs, '.vitepress/basic.jsx')], bundle: true, minify: true,
  // Rollup 分块中保留了只为副作用导入的第三方包，esbuild 会按其 sideEffects 声明去重。
  logOverride: { 'ignored-bare-import': 'debug' },
  legalComments: 'eof', define: { 'process.env.NODE_ENV': '"production"' }
}
const basicDir = join(out, 'basic')
const online = await build({
  ...basic, format: 'esm', splitting: true, chunkNames: '[name]-[hash]', outdir: basicDir, write: false
})
rmSync(basicDir, { recursive: true, force: true })
mkdirSync(basicDir, { recursive: true })
// 入口 CSS 已包含所有控件样式，页面无需加载分块重复输出的样式文件。
for (const file of online.outputFiles) {
  if (file.path.endsWith('.js') || basename(file.path) === 'basic.css') writeFileSync(file.path, file.contents)
}
writeFileSync(join(basicDir, 'index.html'), demoPage('basic', true))

// 打包示例封面，离线打开与在线试用都从当前目录加载，不会访问上传服务。
writeFileSync(join(out, 'cover.png'), read('examples/cover.png'))

// 下载包保留项目相对路径。源码与离线版一起提供，无需安装依赖就能先看效果。
// 将下载工程的入口模板单独放置，避免 VitePress 开发服务器扫描 React 18 专属入口。
const files = { 'examples/index.html': read('.vitepress/example-entry.html.template') }
for (const folder of ['examples', 'examples/fields']) {
  for (const name of readdirSync(join(docs, folder), { withFileTypes: true })) {
    // 排除本地环境配置、临时文件及系统目录元数据。
    if (!name.isFile() || !/^[a-zA-Z][\w-]*(?:\.config)?\.(jsx?|css|json|png|txt)$/.test(name.name)) continue
    files[folder + '/' + name.name] = read(folder + '/' + name.name)
  }
}
for (const file of ['index.html', 'demo.js', 'demo.css', 'cover.png']) files['play/' + file] = read('public/play/' + file)
// file:// 下浏览器限制跨文件的模块加载。离线预览合并脚本，源码工程仍保留轻量入口和分块。
const offline = await build({ ...basic, write: false, outfile: 'basic.js' })
files['play/basic/index.html'] = Buffer.from(demoPage('basic'))
for (const file of offline.outputFiles) files['play/basic/' + basename(file.path)] = file.contents
// 将当前仓库的运行文件作为 npm 工作区随源码提供，尚未发布的版本也可以本地安装。
// 只收录运行文件、编辑器声明与许可文件，不携带仓库的开发脚本、测试和构建工具。
const packages = ['json-editor', 'json-schema-editor', 'json-utils'].map(folder => {
  const source = '../packages/' + folder + '/'
  const target = 'examples/packages/' + folder + '/'
  const { name, version, license, main, module, dependencies, peerDependencies } = json(source + 'package.json')
  files[target + 'package.json'] = Buffer.from(JSON.stringify({
    name, version, license, main, module, dependencies, peerDependencies
  }, null, 2))
  const dir = folder === 'json-utils' ? 'dist/' : 'lib/'
  for (const file of readdirSync(join(docs, source, dir), { withFileTypes: true })) {
    if (!file.isFile() || !/^(index|rich-text)(\.[\w-]+)*\.(js|css|txt)$/.test(file.name)) continue
    files[target + dir + file.name] = read(source + dir + file.name)
  }
  if (folder !== 'json-utils') {
    files[target + 'index.d.ts'] = read(source + 'index.d.ts')
    for (const file of readdirSync(join(docs, source, 'esm'))) {
      if (/\.(mjs|d\.mts)$/.test(file)) files[target + 'esm/' + file] = read(source + 'esm/' + file)
    }
  }
  if (folder === 'json-editor') files[target + 'FORMULA-LICENSE.txt'] = read(source + 'FORMULA-LICENSE.txt')
  return [name, version]
})
files['examples/package.json'] = Buffer.from(JSON.stringify({
  private: true, type: 'module', workspaces: ['packages/*'], scripts: { dev: 'vite', build: 'vite build' },
  dependencies: { react: '^18.3.1', 'react-dom': '^18.3.1', ...Object.fromEntries(packages) },
  devDependencies: { vite: '^5.4.0' }
}, null, 2))

// 离线目录用普通相对链接，直接打开文件也能按名称切换示例。
const entry = (key, title) => `<li><a href="play/${key.startsWith('Basic') ? 'basic/' : ''}index.html?demo=${encodeURIComponent(key)}">${title}</a></li>`
const guides = { Workbench: '设计、编辑和保存', Panel: 'JSONEditor', Designer: 'SchemaEditor',
  BasicPanel: 'JSONEditor 轻量版', BasicDesigner: 'JSONSchemaEditor 轻量版',
  Linkage: '属性配置联动', Theme: '主题品牌色', Custom: '自定义渐变配色器' }
files['index.html'] = Buffer.from(`<!doctype html>
<html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>组件配置面板 · 离线示例</title>
<style>body{font:16px/2 system-ui;color:#182d4a;margin:4% auto;max-width:880px;padding:16px}a{color:#2451aa}ul{columns:220px}</style>
<h1>组件配置面板</h1><p>直接打开示例，或按 <a href="examples/README.txt">说明</a> 修改源码。</p>
<ul>${Object.entries(guides).map(([k, v]) => entry(k, v)).join('')}</ul>
<h2>配置类型</h2><ul>${Object.keys(schemas).map(key => entry(key, key)).join('')}</ul></html>`)
// 使用固定的归档时间，相同源文件重复构建不会产生无意义的二进制差异。
writeFileSync(join(out, 'examples.zip'), zipSync(files, { mtime: new Date(2020, 0, 1) }))
