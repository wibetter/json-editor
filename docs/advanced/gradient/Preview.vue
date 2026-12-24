<script setup>
import { ref } from 'vue'
import { background, initial, presets } from '../../examples/gradient.js'
import '../../examples/gradient.css'

const value = ref({ ...initial })
</script>

<template>
  <div class="example">
    <div class="metric" :style="{ background: background(value) }">
      <div class="stats">
        <div>本月成交额</div>
        <strong>¥128,640</strong>
        <span>较上月 ↑ 18.6%</span>
      </div>
      <svg viewBox="0 0 260 108" aria-hidden="true">
        <path d="M0 20H260 M0 52H260 M0 84H260" stroke="#ffffff4d" stroke-dasharray="3 5"/>
        <path d="M0 84 38 65 65 75 101 38 137 51 176 24 206 36 247 11V108H0Z" fill="#ffffff20"/>
        <path d="M0 84 38 65 65 75 101 38 137 51 176 24 206 36 247 11" stroke="white"
          fill="none" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
        <circle cx="247" cy="11" r="11" fill="#ffffff47"/>
        <circle cx="247" cy="11" r="5" fill="white"/>
      </svg>
    </div>
    <div class="gradient-picker" role="group" aria-label="卡片渐变">
      <div class="heading">
        <strong>卡片渐变</strong>
        <button type="button" @click="value = { ...initial }">恢复默认</button>
      </div>
      <div class="swatches">
        <button v-for="p in presets" :key="p.id" type="button" :aria-label="p.name"
          :aria-pressed="value.preset === p.id" @click="value.preset = p.id">
          <span :style="{ background: background({ preset: p.id, angle: value.angle }) }"
            aria-hidden="true">{{ value.preset === p.id ? '✓' : '' }}</span>
          {{ p.name }}
        </button>
      </div>
      <label>
        渐变角度
        <input v-model.number="value.angle" type="range" min="0" max="360" />
        <output>{{ value.angle }}°</output>
      </label>
    </div>
    <div class="data">
      <span>jsonData.gradient</span>
      <samp>{{ JSON.stringify(value) }}</samp>
    </div>
  </div>
</template>

<style scoped>
.example {
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  padding: clamp(12px, 3vw, 22px);
  margin: 20px 0;
}
.metric {
  position: relative;
  isolation: isolate;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-radius: 12px;
  color: white;
  padding: 24px clamp(16px, 4vw, 32px);
  font-size: 14px;
  overflow: hidden;
}
.metric::before {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, #0d113b8c, transparent);
  z-index: -1;
}
.stats { flex-shrink: 0; }
.stats strong {
  display: block;
  font-size: clamp(25px, 5vw, 38px);
  letter-spacing: -0.035em;
  line-height: 1.25;
  margin: 5px 0 10px;
}
.stats span {
  background: #ffffff26;
  padding: 4px 9px;
  border-radius: 6px;
  font-size: 12px;
}
.metric svg { width: 46%; min-width: 0; margin-left: 12px; }
.gradient-picker { margin: 18px 0; }
.heading, .data {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 6px;
}
.heading button { color: var(--vp-c-brand-1); font-size: 13px; }
.data {
  background: var(--vp-c-bg-soft);
  padding: 10px 14px;
  border-radius: 8px;
  font: 13px/1.6 var(--vp-font-family-mono);
  color: var(--vp-c-text-2);
}
.data samp { color: var(--vp-c-brand-1); overflow-wrap: anywhere; }
</style>
