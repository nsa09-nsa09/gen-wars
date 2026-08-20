<script setup lang="ts">
import type { GenStat } from '../types'

withDefaults(defineProps<{ stats: GenStat[]; size?: 'sm' | 'lg' }>(), { size: 'sm' })
</script>

<template>
  <div class="stats" :class="`stats--${size}`">
    <div v-for="(s, i) in stats" :key="s.label" class="stat" :style="{ '--i': i }">
      <div class="stat__row">
        <span class="stat__label">{{ s.label }}</span>
        <span class="stat__value">{{ s.value }}</span>
      </div>
      <div class="stat__track">
        <div class="stat__fill" :style="{ '--fill': `${s.fill}%` }" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.stats {
  display: grid;
  gap: 9px;
}

.stats--lg {
  gap: 14px;
}

.stat {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
}

.stat__row {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 10px;
  margin-bottom: 5px;
}

.stat__label {
  font-family: var(--font-ui);
  font-size: 11px;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
}

.stats--lg .stat__label {
  font-size: 12px;
  letter-spacing: 0.22em;
}

.stat__value {
  font-family: var(--font-ui);
  font-size: 17px;
  font-weight: 600;
  white-space: nowrap;
  color: var(--ink);
}

.stats--lg .stat__value {
  font-size: 22px;
}

.stat__track {
  height: 8px;
  background: rgba(255, 255, 255, 0.72);
  border-radius: var(--r-pill);
  overflow: hidden;
}

.stats--lg .stat__track {
  height: 11px;
}

.stat__fill {
  height: 100%;
  width: var(--fill);
  background: linear-gradient(90deg, var(--accent) 0%, var(--accent-deep) 100%);
  border-radius: var(--r-pill);
  animation: fillBar 0.9s var(--ease-out) both;
  animation-delay: calc(var(--i) * 110ms);
}

@keyframes fillBar {
  from {
    width: 0;
  }
  to {
    width: var(--fill);
  }
}
</style>
