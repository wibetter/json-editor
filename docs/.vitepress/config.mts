import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
// 部署地址：https://json-editor-docs.netlify.app/
const base = '/'

const guide = [
  { text: '工具定位', link: '/guide/introduction' },
  { text: '接入组件属性配置面板', link: '/guide/quick-start' },
  { text: '设计组件属性配置面板', link: '/guide/schema' },
  { text: '属性配置联动', link: '/guide/linkage' },
  { text: '主题品牌色', link: '/guide/theme' },
]
const fields = [
  { text: '全部配置类型', link: '/types/' },
  { text: '文本与内容', link: '/types/content' },
  { text: '开关、数字与选择', link: '/types/selection' },
  { text: '日期与时间', link: '/types/dates' },
  { text: '对象与数组', link: '/types/structure' },
  { text: '数据源配置', link: '/types/data-source' },
  { text: '功能配置', link: '/types/features' },
  { text: '尺寸与样式', link: '/types/style' },
  { text: '旧版配置类型', link: '/types/legacy' },
]
const typeGroups = [
  {
    text: '文本与链接',
    items: [
      { text: 'input · 单行文本', link: '/types/#单行文本-input' },
      { text: 'textarea · 多行文本', link: '/types/#多行文本-textarea' },
      { text: 'url · 链接地址', link: '/types/#链接地址-url' },
    ],
  },
  {
    text: '富文本与源码',
    items: [
      { text: 'text-editor · 富文本', link: '/types/#富文本-text-editor' },
      { text: 'htmlarea · HTML 源码', link: '/types/#html-源码-htmlarea' },
      { text: 'codearea · JavaScript 源码', link: '/types/#javascript-源码-codearea' },
      { text: 'json · JSON 源码', link: '/types/#json-源码-json' },
    ],
  },
  {
    text: '开关、数值与评分',
    items: [
      { text: 'boolean · 开关', link: '/types/#开关-boolean' },
      { text: 'number · 数字输入', link: '/types/#数字输入-number' },
      { text: 'slider · 数值滑块', link: '/types/#数值滑块-slider' },
      { text: 'input-rate · 星级评分', link: '/types/#星级评分-input-rate' },
    ],
  },
  {
    text: '枚举与层级选择',
    items: [
      { text: 'radio · 单选框', link: '/types/#单选框-radio' },
      { text: 'button-group-select · 按钮组单选', link: '/types/#按钮组单选-button-group-select' },
      { text: 'select · 下拉选择', link: '/types/#下拉选择-select' },
      { text: 'input-table · 表格选择', link: '/types/#表格选择-input-table' },
      { text: 'checkboxes · 复选框', link: '/types/#复选框-checkboxes' },
      { text: 'cascader · 级联选择', link: '/types/#级联选择-cascader' },
    ],
  },
  {
    text: '日期与时间',
    items: [
      { text: 'date · 日期', link: '/types/#日期-date' },
      { text: 'date-time · 日期时间', link: '/types/#日期时间-date-time' },
      { text: 'time · 时刻', link: '/types/#时刻-time' },
      { text: 'date-range · 日期或时间范围', link: '/types/#日期或时间范围-date-range' },
    ],
  },
  {
    text: '对象与数组',
    items: [
      { text: 'object · 对象', link: '/types/#对象-object' },
      { text: 'array · 数组', link: '/types/#数组-array' },
    ],
  },
  {
    text: '数据源配置',
    items: [
      { text: 'api · 接口配置', link: '/types/#接口配置-api' },
    ],
  },
  {
    text: '功能配置',
    items: [
      { text: 'input-image · 图片上传', link: '/types/#图片上传-input-image' },
      { text: 'input-formula · 公式', link: '/types/#公式-input-formula' },
    ],
  },
  {
    text: '尺寸与样式',
    items: [
      { text: 'color · 颜色', link: '/types/#颜色-color' },
      { text: 'quantity · 带单位的数值', link: '/types/#带单位的数值-quantity' },
      { text: 'padding-margin · 内外边距', link: '/types/#内外边距-padding-margin' },
      { text: 'flex-style · 内部对齐', link: '/types/#内部对齐-flex-style' },
      { text: 'text-style · 字体样式', link: '/types/#字体样式-text-style' },
      { text: 'border · 边框', link: '/types/#边框-border' },
      { text: 'border-radius · 圆角', link: '/types/#圆角-border-radius' },
      { text: 'background-style · 背景与阴影', link: '/types/#背景与阴影-background-style' },
    ],
  },
  {
    text: '旧版盒模型、数据源与事件',
    items: [
      { text: 'box-style · 盒子模型', link: '/types/#盒子模型-box-style' },
      { text: 'datasource · 静态数据源', link: '/types/#静态数据源-datasource' },
      { text: 'dynamic-data · 动态数据源', link: '/types/#动态数据源-dynamic-data' },
      { text: 'event · 事件', link: '/types/#事件-event' },
    ],
  },
]

const extension = { text: '添加自定义配置类型', link: '/advanced/custom-type' }

export default defineConfig({
  lang: 'zh-CN',
  title: 'JSON Editor 开发者手册',
  description: '为低代码平台设计组件 Schema，生成组件属性面板，在画布中渲染实例 props。',
  base,
  outDir: '../online-docs',
  head: [
    // 百度统计：public/js/tongji.js，构建后每个 HTML 页面 head 中都会引入
    ['script', { src: `${base}js/tongji.js` }],
  ],
  themeConfig: {
    nav: [
      { text: '指南', link: guide[0].link },
      { text: '配置类型', link: fields[0].link },
      extension,
      { text: 'SchemaEditor', link: '/guide/schema-editor' },
      { text: 'Demo', link: 'https://wibetter.github.io/json-editor/online-demo/7.1.0/index.html' },
    ],
    sidebar: {
      '/': [
        { text: '开发指南', items: guide },
        { text: '配置类型', items: fields },
        { text: '扩展开发', items: [extension] },
      ],
      '/types/': [fields[0], ...typeGroups],
    },
    search: { provider: 'local' },
    outline: { label: '本页目录', level: [2, 3] },
    docFooter: { prev: '上一页', next: '下一页' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/wibetter/json-editor' }],
  },
})
