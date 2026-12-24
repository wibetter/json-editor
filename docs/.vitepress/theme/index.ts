import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import ManualDemo from './ManualDemo.vue'

// 复用默认主题的搜索、侧栏、深色模式和站内导航。正文只声明示例名称与静态图例。
export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('ManualDemo', ManualDemo)
  }
} satisfies Theme
