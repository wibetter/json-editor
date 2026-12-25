// 交互页与正文共用同一套 React 示例和 JSON。按需打开独立页面，浏览指南时无需加载编辑器包。
import { createRequire } from 'node:module'
import { tmpdir } from 'node:os'
import config from '../../build/docs-demo.config.js'
import { zipSync } from 'fflate'
import { readFileSync, writeFileSync, mkdtempSync, readdirSync, rmSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { join } from 'node:path'

const docs = fileURLToPath(new URL('../', import.meta.url))
const out = join(docs, 'public/play')
const read = path => readFileSync(join(docs, path))
const json = path => JSON.parse(read(path).toString())
const schemas = Object.fromEntries(readdirSync(join(docs, 'examples/fields')).filter(f => f.endsWith('.json'))
  .map(file => [file.slice(0, -5), json('examples/fields/' + file)]))
// 使用工作区安装的 AKFun，避免文档项目的 Vue 3 与构建工具的 Vue loader 互相影响。
process.chdir(join(docs, '..'))
const require = createRequire(join(docs, '../package.json'))
const { build } = require('akfun')
// 从 AKFun 自身解析 Webpack，兼容嵌套安装和没有根锁文件的工作区。
const requireFromAkfun = createRequire(require.resolve('akfun'))
const webpackVersion = requireFromAkfun('webpack/package.json').version
const compile = (dest, offline) => new Promise(resolve => {
  build('build', config(dest, schemas, offline), undefined, resolve)
})
await compile(out, false)
writeFileSync(join(out, 'cover.png'), read('examples/cover.png'))

// 递归归档嵌套的 JS、CSS、类型声明和许可文件，避免遗漏带哈希的异步分块。
const files = { 'examples/index.html': read('.vitepress/example-entry.html.template') }
function collect(source, target) {
  for (const item of readdirSync(source, { withFileTypes: true })) {
    const file = join(source, item.name)
    const key = target + '/' + item.name
    if (item.isDirectory()) collect(file, key)
    else if (item.isFile()) files[key] = readFileSync(file)
  }
}

for (const folder of ['examples', 'examples/fields']) {
  for (const name of readdirSync(join(docs, folder), { withFileTypes: true })) {
    // 排除本地环境配置、临时文件及系统目录元数据。
    if (!name.isFile() || !/^[a-zA-Z][\w-]*(?:\.config)?\.(jsx?|css|json|png|txt)$/.test(name.name)) continue
    files[folder + '/' + name.name] = read(folder + '/' + name.name)
  }
}
// 离线页面和在线页面使用不同的输出目录，构建离线包时不会清除线上分块。
const offlineDir = mkdtempSync(join(tmpdir(), 'json-editor-docs-'))
try {
  await compile(offlineDir, true)
  collect(offlineDir, 'play')
  files['play/cover.png'] = read('examples/cover.png')
} finally {
  rmSync(offlineDir, { recursive: true, force: true })
}

// 将当前仓库的运行文件作为 npm 工作区随源码提供，尚未发布的版本也可以本地安装。
// 只收录运行文件、编辑器声明与许可文件，不携带仓库的开发脚本、测试和构建工具。
const packages = ['json-editor', 'json-schema-editor', 'json-utils'].map(folder => {
  const source = '../packages/' + folder + '/'
  const target = 'examples/packages/' + folder + '/'
  const { name, version, license, main, module, types, exports, dependencies, peerDependencies, files: publishedFiles } = json(source + 'package.json')
  files[target + 'package.json'] = Buffer.from(JSON.stringify({
    name, version, license, main, module, types, exports, dependencies, peerDependencies
  }, null, 2))
  // 按工作区包的发布清单收录运行文件、类型和许可，避免下载工程附带未发布的内部产物。
  // 两个编辑器逐项列出目录和文件。工具包的 dist/* 表示收录整个 dist 目录。
  for (const item of publishedFiles) {
    if (item.endsWith('/') || item.endsWith('/*')) {
      const dir = item.replace(/\/\*?$/, '')
      collect(join(docs, source, dir), target + dir)
    } else {
      files[target + item] = read(source + item)
    }
  }
  return [name, version]
})
files['examples/package.json'] = Buffer.from(JSON.stringify({
  private: true, workspaces: ['packages/*'], scripts: { dev: 'akfun dev', build: 'akfun build' },
  dependencies: { react: '^18.3.1', 'react-dom': '^18.3.1', ...Object.fromEntries(packages) },
  devDependencies: { akfun: json('../package.json').devDependencies.akfun },
  // 下载工程沿用本次构建的编译器版本。5.114.1 的默认压缩器会使 React 18 示例白屏。
  overrides: {
    ...json('../package.json').overrides,
    webpack: webpackVersion === '5.114.1' ? '5.113.0' : webpackVersion
  }
}, null, 2))

// 离线目录用普通相对链接，直接打开文件也能按名称切换示例。
const entry = (key, title) => `<li><a href="play/index.html?demo=${encodeURIComponent(key)}">${title}</a></li>`
const guides = { Workbench: '设计、编辑和保存', Panel: 'JSONEditor', Designer: 'SchemaEditor',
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
