<script setup lang="ts">
import { ref, computed } from 'vue'
import { withBase } from 'vitepress'

// 首屏展示真实截图，读者点运行才加载完整的 React 示例。切回图例时销毁临时表单。
const props = defineProps<{ name: string, title: string, height?: string, basic?: boolean }>()
const active = ref(false)
const address = computed(() =>
  withBase(props.basic ? '/play/basic/index.html' : '/play/index.html') + '?demo=' + encodeURIComponent(props.name))
</script>

<template>
  <section class="example-box" :aria-label="title">
    <div class="tools">
      <button type="button" :aria-pressed="active" @click="active = !active">
        {{ active ? '返回图例' : '运行示例' }}
      </button>
      <a :href="address" target="_blank" rel="noopener">在新窗口打开</a>
    </div>
    <!-- iframe 隔离编辑器全局样式。窄屏上复杂弹窗可从上方链接进入全页。 -->
    <iframe v-if="active" :title="title" :src="address" :height="height || '380'" />
    <div v-else class="illustration"><slot /></div>
  </section>
</template>

<style scoped>
/* 截图本身带有编辑器内边距。白色底板保留各控件在默认主题下的真实背景。 */
.example-box { margin: 20px 0; border: 1px solid var(--vp-c-divider); border-radius: 12px; overflow: hidden; }
.tools { display: flex; align-items: center; gap: 16px; padding: 10px 14px; background: var(--vp-c-bg-soft); font-size: 14px; }
.tools button { background: var(--vp-c-brand-3); color: var(--vp-c-white); padding: 2px 13px; border-radius: 6px; font-weight: 600; }
.tools button:hover { background: var(--vp-c-brand-2); }
.tools a { text-decoration: none; }
iframe { display: block; border: none; width: 100%; background: white; max-height: 82vh; }
.illustration { background: white; }
.illustration :deep(p) { margin: 0; }
.illustration :deep(img) { width: 100%; height: auto; margin: auto; }
</style>
