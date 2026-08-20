<script setup lang="ts">
import { computed } from 'vue'
import type { Generation } from '../types'

const props = defineProps<{ gen: Generation; index: number }>()

/** The per-generation hue shift lives here — the rest of the UI stays pure crimson. */
const style = computed(() => ({ '--hue': `${props.gen.hue}deg` }))
</script>

<template>
  <div class="portrait" :class="`sil-${gen.silhouette}`" :style="style">
    <div class="portrait__wash" aria-hidden="true" />
    <div class="figure" aria-hidden="true">
      <span class="figure__accessory" />
      <span class="figure__head" />
      <span class="figure__body" />
    </div>
    <div class="portrait__halftone" aria-hidden="true" />
    <div class="portrait__lines" aria-hidden="true" />
    <div class="portrait__cross" aria-hidden="true">
      <span>+</span><span>+</span><span>+</span><span>+</span>
    </div>
    <span class="portrait__glyph" aria-hidden="true">{{ gen.glyph }}</span>
    <span class="portrait__index">{{ String(index + 1).padStart(2, '0') }}</span>
  </div>
</template>

<style scoped>
.portrait {
  position: relative;
  overflow: hidden;
  min-height: 0;
  background: var(--accent-soft);
  border: 1px solid var(--glass-border);
  border-radius: var(--r-md);
  box-shadow: var(--shadow-card);
  filter: hue-rotate(var(--hue));
}

.portrait__wash {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(72% 58% at 50% 14%, #fff6dc 0%, transparent 62%),
    linear-gradient(168deg, #ffd979 0%, var(--accent) 46%, #d98f13 100%);
}

.figure {
  position: absolute;
  left: 50%;
  bottom: 0;
  translate: -50% 0;
  width: 100%;
  height: 92%;
}

.figure__head,
.figure__body,
.figure__accessory {
  position: absolute;
  left: 50%;
  translate: -50% 0;
  background: #2a1d05;
  box-shadow: 0 0 0 5px rgba(255, 246, 220, 0.45);
}

.figure__head {
  top: 13%;
  width: 36%;
  aspect-ratio: 0.84;
  border-radius: 48% 48% 44% 44% / 54% 54% 46% 46%;
}

.figure__body {
  bottom: 0;
  width: 96%;
  height: 50%;
  border-radius: 44% 44% 0 0 / 92% 92% 0 0;
}

.figure__accessory {
  opacity: 0.95;
}

/* boomer — hat brim */
.sil-1 .figure__accessory {
  top: 8%;
  width: 52%;
  height: 4.5%;
  border-radius: 40%;
}
.sil-1 .figure__head {
  border-radius: 46% 46% 40% 40% / 50% 50% 50% 50%;
}

/* millennial — headphone band */
.sil-2 .figure__accessory {
  top: 9%;
  width: 44%;
  height: 20%;
  border-radius: 50% 50% 0 0;
  background: transparent;
  border: 10px solid #2a1d05;
  border-bottom: none;
  box-shadow: none;
}

/* gen z — hood */
.sil-3 .figure__accessory {
  top: 7%;
  width: 46%;
  height: 36%;
  border-radius: 50% 50% 30% 30%;
}

/* alpha — halo / device ring */
.sil-4 .figure__accessory {
  top: 5%;
  width: 38%;
  height: 8%;
  border-radius: 50%;
  background: transparent;
  border: 8px solid #fff6dc;
  box-shadow: 0 0 22px rgba(255, 255, 255, 0.85);
}

.portrait__halftone {
  position: absolute;
  inset: 0;
  background-image: radial-gradient(circle at center, rgba(90, 60, 10, 0.5) 1.4px, transparent 1.7px);
  background-size: 7px 7px;
  opacity: 0.3;
}

.portrait__lines {
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(to bottom, rgba(120, 90, 20, 0.14) 0 2px, transparent 2px 7px);
  opacity: 0.5;
}

/* technical crosshairs in the frame corners */
.portrait__cross {
  position: absolute;
  inset: 14px;
  pointer-events: none;
}

.portrait__cross span {
  position: absolute;
  font-family: var(--font-ui);
  font-size: 11px;
  line-height: 1;
  color: #fff8e6;
  opacity: 0.75;
}

.portrait__cross span:nth-child(1) {
  top: 0;
  left: 0;
}
.portrait__cross span:nth-child(2) {
  top: 0;
  right: 0;
}
.portrait__cross span:nth-child(3) {
  bottom: 0;
  left: 0;
}
.portrait__cross span:nth-child(4) {
  bottom: 0;
  right: 0;
}

.portrait__glyph {
  position: absolute;
  right: 12px;
  bottom: 2px;
  font-size: clamp(56px, 6vw, 96px);
  line-height: 1;
  color: rgba(42, 29, 5, 0.32);
}

.portrait__index {
  position: absolute;
  top: 14px;
  left: 16px;
  padding: 5px 12px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.2em;
  color: var(--ink);
  background: rgba(255, 255, 255, 0.82);
  border-radius: var(--r-pill);
}
</style>
