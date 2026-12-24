---
layout: page
sidebar: false
title: 设计组件模型，渲染配置面板
description: 用 SchemaEditor 定义组件的配置结构，用 JSONEditor 渲染配置面板。通过指标卡示例学习设计、预览、保存与扩展。
---

<script setup>
import { withBase } from 'vitepress'
</script>

<main class="manual-home">
  <header>
    <p class="eyebrow">React 组件配置 · 使用手册</p>
    <h1>从组件模型到配置面板</h1>
    <p>用一张指标卡学会设计字段、编辑实例和保存配置。两个编辑器都从包名直接导入，复杂控件首次显示时自动加载。</p>
    <nav aria-label="示例与源码">
      <a class="start" :href="withBase('/guide/quick-start.html')">快速开始</a>
      <a :href="withBase('/guide/quick-start.html#安装')">通过 npm 安装</a>
      <a :href="withBase('/play/examples.zip')" download>下载源码与离线示例 ↓</a>
    </nav>
  </header>
  <div class="products">
    <a :href="withBase('/guide/schema-editor.html')">
      <span class="role">组件模型设计器</span>
      <h2>SchemaEditor</h2>
      <p>决定面板能改什么。在设计树中增删字段、调整分组，设置默认值和联动规则。同一份 Schema 可以供多张卡片复用。</p>
      <strong>学习设计模型 →</strong>
      <div class="screen"><img :src="withBase('/images/quick-start/schema-designer.png')" alt="指标卡设计树，按行定义字段名、控件与标题"></div>
    </a>
    <a :href="withBase('/guide/json-editor.html')">
      <span class="role">组件配置面板编辑器</span>
      <h2>JSONEditor</h2>
      <p>为选中的组件生成配置面板。35 种控件支持文本、数据源、公式和样式等配置。每次提交都能拿到完整数据，直接更新预览。</p>
      <strong>学习渲染面板 →</strong>
      <div class="screen"><img :src="withBase('/images/quick-start/panel-preview.png')" alt="JSONEditor 展示标题、金额、单位开关和业务卡片"></div>
    </a>
  </div>
  <nav class="paths" aria-label="配置类型与专题">
    <a :href="withBase('/types/')"><strong>35 种配置类型 →</strong><span>按使用场景选控件，查参数与返回值</span></a>
    <a :href="withBase('/guide/linkage.html')"><strong>属性配置联动 →</strong><span>计算金额，按条件显示优惠说明</span></a>
    <a :href="withBase('/guide/theme.html')"><strong>主题品牌色 →</strong><span>统一主色、按钮和暗黑模式</span></a>
    <a :href="withBase('/advanced/custom-type.html')"><strong>自定义配置类型 →</strong><span>给两个编辑器添加渐变配色器</span></a>
  </nav>
</main>

<style scoped>
/* 两个入口并排展示同一份模型在设计与使用阶段的样子。窄屏依次阅读，图片保持原比例。 */
.manual-home { max-width: 1160px; padding: 52px 32px 56px; margin: auto; line-height: 1.7; }
.manual-home header { text-align: center; }
.manual-home p, .paths span { color: var(--vp-c-text-2); }
.manual-home .eyebrow, .manual-home strong, .role { color: var(--vp-c-brand-1); font-weight: 600; font-size: 15px; }
.manual-home h1 { margin: 10px 0 14px; font-size: clamp(28px,4vw,48px); font-weight: 720; line-height: 1.25; }
.manual-home header nav { display: flex; justify-content: center; flex-wrap: wrap; gap: 12px; margin: 24px 0 36px; }
.manual-home header a { background: var(--vp-c-default-soft); padding: 9px 22px; border-radius: 24px; font-size: 14px; font-weight: 600; }
.manual-home header .start { background: var(--vp-c-brand-3); color: white; }
.manual-home header a:hover { opacity: .85; }
.products, .paths { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); gap: 20px; }
.products > a, .paths a { border: 1px solid var(--vp-c-divider); border-radius: 18px; transition: border-color .15s; }
.products > a { display: flex; flex-direction: column; padding: 24px; background: linear-gradient(140deg,var(--vp-c-brand-soft),var(--vp-c-bg) 65%); }
.products > a:nth-child(2) { background: linear-gradient(140deg,var(--vp-c-green-soft),var(--vp-c-bg) 65%); }
.products > a:nth-child(2) :is(.role,strong) { color: var(--vp-c-green-1); }
.products a:hover, .paths a:hover { border-color: var(--vp-c-brand-1); }
.products h2 { margin: 4px 0 10px; font-size: 30px; font-weight: 700; line-height: 1.35; }
.products strong { display: block; margin: 14px 0 18px; }
.screen { margin-top: auto; overflow: hidden; background: white; border-radius: 10px; border: 1px solid #dfe4ed; display: flex; align-items: center; aspect-ratio: 2 / 1; }
.screen img { width: 100%; height: 100%; object-fit: contain; }
.paths { margin-top: 20px; grid-template-columns: repeat(4,minmax(0,1fr)); }
.paths a { padding: 18px; }
.paths span { display: block; font-size: 14px; margin-top: 6px; }
@media (max-width: 930px) { .paths { grid-template-columns: repeat(2,minmax(0,1fr)); } }
@media (max-width: 720px) {
  .manual-home { padding: 32px 18px; }
  .products, .paths { grid-template-columns: minmax(0,1fr); gap: 12px; }
  .products > a { padding: 18px; }
  .products h2 { font-size: 25px; }
}
</style>
