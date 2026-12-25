import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
// 部署地址：https://json-editor-docs.netlify.app/
const base = '/'

// 入门按操作顺序阅读。需要查参数时可以直接从配置类型进入各个控件。
const guide = [
  { text: '认识两个编辑器', link: '/guide/introduction' },
  { text: '快速开始 · 指标卡', link: '/guide/quick-start' },
  { text: 'SchemaEditor · 设计模型', link: '/guide/schema-editor' },
  { text: 'JSONEditor · 渲染面板', link: '/guide/json-editor' },
  { text: '字段配置与数据结构', link: '/guide/schema' },
]
const topics = [
  { text: '属性配置联动', link: '/guide/linkage' },
  { text: '主题品牌色', link: '/guide/theme' },
  { text: '添加自定义配置类型', link: '/advanced/custom-type' },
  { text: '组件事件与动作', link: '/advanced/component-events' },
  { text: '部署与故障排查', link: '/guide/performance' },
  { text: '从 7.x 升级', link: '/guide/migration-v8' },
]
const fields = [
  { text: '全部配置类型', link: '/types/' },
  { text: '文本与内容', link: '/types/content' },
  { text: '开关、数字与选择', link: '/types/selection' },
  { text: '日期与时间', link: '/types/dates' },
  { text: '对象与数组', link: '/types/structure' },
  { text: '数据源配置', link: '/types/data-source' },
  { text: '功能配置', link: '/types/features' },
  { text: '事件', link: '/types/events' },
  { text: '尺寸与样式', link: '/types/style' },
]
const typeGroups = [
  {
    text: '文本与链接',
    items: [
      { text: 'input · 单行文本', link: '/types/input' },
      { text: 'textarea · 多行文本', link: '/types/textarea' },
      { text: 'url · 链接地址', link: '/types/url' },
    ],
  },
  {
    text: '富文本与源码',
    items: [
      { text: 'text-editor · 富文本', link: '/types/text-editor' },
      { text: 'htmlarea · HTML 源码', link: '/types/htmlarea' },
      { text: 'codearea · JavaScript 源码', link: '/types/codearea' },
      { text: 'json · JSON 源码', link: '/types/json' },
    ],
  },
  {
    text: '开关、数值与评分',
    items: [
      { text: 'boolean · 开关', link: '/types/boolean' },
      { text: 'number · 数字输入', link: '/types/number' },
      { text: 'slider · 数值滑块', link: '/types/slider' },
      { text: 'input-rate · 星级评分', link: '/types/input-rate' },
    ],
  },
  {
    text: '枚举与层级选择',
    items: [
      { text: 'radio · 单选框', link: '/types/radio' },
      { text: 'button-group-select · 按钮组单选', link: '/types/button-group-select' },
      { text: 'select · 下拉选择', link: '/types/select' },
      { text: 'input-table · 表格选择', link: '/types/input-table' },
      { text: 'checkboxes · 复选框', link: '/types/checkboxes' },
      { text: 'cascader · 级联选择', link: '/types/cascader' },
    ],
  },
  {
    text: '日期与时间',
    items: [
      { text: 'date · 日期', link: '/types/date' },
      { text: 'date-time · 日期时间', link: '/types/date-time' },
      { text: 'time · 时刻', link: '/types/time' },
      { text: 'date-range · 日期或时间范围', link: '/types/date-range' },
    ],
  },
  {
    text: '对象与数组',
    items: [
      { text: 'object · 对象', link: '/types/object' },
      { text: 'array · 数组', link: '/types/array' },
    ],
  },
  {
    text: '数据源配置',
    items: [
      { text: 'api · 接口配置', link: '/types/api' },
    ],
  },
  {
    text: '功能配置',
    items: [
      { text: 'input-image · 图片上传', link: '/types/input-image' },
      { text: 'input-formula · 公式', link: '/types/input-formula' },
    ],
  },
  {
    text: '事件',
    items: [
      { text: 'event-action · 事件配置', link: '/types/event-action' },
    ],
  },
  {
    text: '尺寸与样式',
    items: [
      { text: 'color · 颜色', link: '/types/color' },
      { text: 'quantity · 带单位的数值', link: '/types/quantity' },
      { text: 'padding-margin · 内外边距', link: '/types/padding-margin' },
      { text: 'flex-style · 内部对齐', link: '/types/flex-style' },
      { text: 'text-style · 字体样式', link: '/types/text-style' },
      { text: 'border · 边框', link: '/types/border' },
      { text: 'border-radius · 圆角', link: '/types/border-radius' },
      { text: 'background-style · 背景与阴影', link: '/types/background-style' },
      { text: 'css-code · 自定义样式', link: '/types/css-code' },
    ],
  },
]

export default defineConfig({
  lang: 'zh-CN',
  title: 'JSON Editor 开发者手册',
  description: '用 SchemaEditor 设计组件模型，用 JSONEditor 渲染 React 组件配置面板。查阅 36 种配置类型与完整示例。',
  base,
  outDir: '../online-docs',
  head: [
    // 百度统计：public/js/tongji.js，构建后每个 HTML 页面 head 中都会引入
    ['script', { src: `${base}js/tongji.js` }],
  ],
  themeConfig: {
    notFound: {
      title: '没有找到这个页面',
      quote: '链接可能已失效。请回到首页，打开接入示例或按配置类型查找用法。',
      linkLabel: '返回 JSON Editor 开发者手册首页',
      linkText: '返回手册首页',
    },
    nav: [
      { text: '指南', link: guide[0].link },
      { text: 'SchemaEditor', link: guide[2].link },
      { text: 'JSONEditor', link: guide[3].link },
      { text: '配置类型', link: fields[0].link },
      { text: '专题', items: topics },
      { text: 'Demo', link: 'https://wibetter.github.io/json-editor/online-demo/8.x/index.html' },
    ],
    sidebar: {
      '/': [
        { text: '开发指南', items: guide },
        { text: '配置类型', items: fields },
        { text: '进阶专题', items: topics },
      ],
      '/types/': [fields[0], ...typeGroups, { text: '进阶专题', items: topics }],
    },
    search: { provider: 'local' },
    outline: { label: '本页目录', level: [2, 3] },
    docFooter: { prev: '上一页', next: '下一页' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/wibetter/json-editor' }],
  },
})
