<script setup lang="ts">
import { SLIDES } from '../data/generations'

defineProps<{ current: number; total: number; label: string; playing: boolean }>()

const emit = defineEmits<{
  (e: 'go', index: number): void
  (e: 'prev' | 'next' | 'overview'): void
}>()
</script>

<template>
  <footer class="hud">
    <div class="hud__left">
      <span class="counter">{{ String(current + 1).padStart(2, '0') }}</span>
      <span class="counter counter--dim">/ {{ String(total).padStart(2, '0') }}</span>
      <span class="hud__label kicker">{{ label }}</span>
      <span v-if="playing" class="chip chip--amber hud__auto">● auto</span>
    </div>

    <nav class="dots" aria-label="Slides">
      <button
        v-for="(slide, i) in SLIDES"
        :key="i"
        class="dot"
        :class="{ 'dot--on': i === current }"
        :aria-label="`Go to slide ${i + 1}: ${slide.label}`"
        :aria-current="i === current"
        @click="emit('go', i)"
      />
    </nav>

    <div class="hud__right">
      <span class="hud__keys">← → move · G grid · H hide ui · P autoplay</span>
      <button class="btn-ghost btn-ghost--icon" aria-label="Previous slide" @click="emit('prev')">
        ◀
      </button>
      <button class="btn-ghost btn-ghost--icon" aria-label="Next slide" @click="emit('next')">▶</button>
      <button class="btn-ghost" @click="emit('overview')">Grid</button>
    </div>
  </footer>
</template>

<style scoped>
.hud {
  position: absolute;
  left: var(--rail-w);
  right: var(--rail-w);
  bottom: 0;
  z-index: 50;
  height: 84px;
  padding: 0 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 30px;
  margin: 0 16px 16px;
  background: var(--glass-strong);
  border: 1px solid var(--glass-border);
  border-radius: var(--r-pill);
  backdrop-filter: var(--blur);
  -webkit-backdrop-filter: var(--blur);
  box-shadow: var(--shadow-card);
}

.hud__left {
  display: flex;
  align-items: baseline;
  gap: 12px;
}

.counter {
  font-family: var(--font-display);
  font-size: 30px;
  font-weight: 700;
  color: var(--accent);
  text-shadow: var(--glow-amber);
}

.counter--dim {
  font-family: var(--font-display);
  font-size: 20px;
  color: var(--muted);
}

.hud__label {
  margin-left: 14px;
  font-size: 14px;
}

.hud__auto {
  margin-left: 6px;
  animation: pulse 1.6s ease-in-out infinite;
}

@keyframes pulse {
  50% {
    opacity: 0.3;
  }
}

.dots {
  display: flex;
  gap: 12px;
}

.dot {
  width: 30px;
  height: 6px;
  border-radius: var(--r-pill);
  background: rgba(255, 255, 255, 0.7);
  transition:
    background 0.25s var(--ease-out),
    box-shadow 0.25s var(--ease-out);
}

.dot:hover {
  background: var(--accent-soft);
}

.dot--on {
  width: 44px;
  background: linear-gradient(90deg, var(--accent) 0%, var(--accent-deep) 100%);
  box-shadow: var(--glow-amber);
}

.hud__right {
  display: flex;
  align-items: center;
  gap: 10px;
}

.hud__keys {
  margin-right: 6px;
  font-size: 12px;
  font-weight: 500;
  color: var(--muted);
}

.btn-ghost--icon {
  width: 44px;
  padding: 0;
  justify-content: center;
}
</style>
