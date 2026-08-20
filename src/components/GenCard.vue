<script setup lang="ts">
import GenPortrait from './GenPortrait.vue'
import StatBars from './StatBars.vue'
import type { CardState, Generation } from '../types'

withDefaults(
  defineProps<{
    gen: Generation
    /** 'equal' = compare view, 'focus' = expanded, 'muted' = shrunk next to a focused card. */
    state?: CardState
    index?: number
    /** 'deck' = fixed 1920x1080 stage sizing, 'site' = fluid page sizing. */
    variant?: 'deck' | 'site'
  }>(),
  { state: 'equal', index: 0, variant: 'deck' },
)

defineEmits<{ (e: 'focus'): void }>()
</script>

<template>
  <article
    class="card"
    :class="[`card--${state}`, `card--${variant}`]"
    @click.stop="$emit('focus')"
  >
    <GenPortrait :gen="gen" :index="index" class="card__portrait" />

    <div class="body">
      <p class="years">{{ gen.years }}</p>
      <h2 class="name display">{{ gen.name }}</h2>
      <p class="tagline">{{ gen.tagline }}</p>

      <ul class="bullets">
        <li v-for="(b, i) in gen.bullets" :key="i" :style="{ '--i': i }">{{ b }}</li>
      </ul>

      <StatBars class="card__stats" :stats="gen.stats" :size="state === 'focus' ? 'lg' : 'sm'" />
    </div>
  </article>
</template>

<style scoped>
.card {
  position: relative;
  display: grid;
  min-width: 0;
  min-height: 0;
  padding: 18px;
  gap: 18px;
  overflow: hidden;
  border: 1px solid var(--glass-border);
  border-radius: var(--r-lg);
  background: var(--glass-strong);
  backdrop-filter: var(--blur);
  -webkit-backdrop-filter: var(--blur);
  box-shadow: var(--shadow-card);
  transition:
    opacity 0.55s var(--ease-out),
    filter 0.55s var(--ease-out),
    border-color 0.55s var(--ease-out),
    padding 0.55s var(--ease-out);
}

/* ── deck variant: fixed sizing on the 1920x1080 stage ── */
.card--deck {
  height: 100%;
  cursor: pointer;
  animation: cardIn 0.7s var(--ease-snap) both;
}

@keyframes cardIn {
  from {
    opacity: 0;
    transform: translate3d(0, 40px, 0) scale(0.98);
  }
  to {
    opacity: 1;
    transform: none;
    filter: blur(0);
  }
}

/* ── site variant: fluid, hover-lifting card in the page grid ── */
.card--site {
  height: 100%;
  padding: clamp(14px, 1.4vw, 20px);
  gap: clamp(14px, 1.4vw, 18px);
  transition:
    border-color 0.3s var(--ease-out),
    box-shadow 0.3s var(--ease-out),
    transform 0.3s var(--ease-out);
}

.card--site:hover {
  background: var(--glass-solid);
  box-shadow: var(--shadow-lift);
  transform: translateY(-5px);
}

/* ── states ───────────────────────────────────────────── */
.card--equal,
.card--muted {
  grid-template-columns: 1fr;
  grid-template-rows: 228px 1fr;
}

.card--site.card--equal {
  grid-template-rows: auto 1fr;
}

.card--site .card__portrait {
  aspect-ratio: 4 / 3;
}

.card--focus {
  grid-template-columns: 300px 1fr;
  grid-template-rows: 1fr;
  gap: 34px;
  padding: 26px;
  align-items: center;
  background: var(--glass-solid);
  box-shadow: var(--shadow-lift);
}

.card--focus .card__portrait {
  align-self: center;
  height: 440px;
}

.card--muted {
  opacity: 0.78;
  background: var(--glass);
}

.card--muted .bullets {
  display: none;
}

.card--equal .bullets li:nth-child(n + 3) {
  display: none;
}

/* ── body ─────────────────────────────────────────────── */
.body {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.card--focus .body {
  align-self: stretch;
}

.years {
  margin: 0 0 6px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.2em;
  color: var(--muted);
}

.name {
  margin: 0;
  font-size: clamp(30px, 3vw, 44px);
  color: var(--ink);
  transition: font-size 0.55s var(--ease-out);
}

.card--focus .name {
  font-size: 60px;
}

.card--muted .name {
  font-size: 32px;
}

.tagline {
  margin: 8px 0 0;
  font-size: clamp(14px, 1.1vw, 16px);
  font-weight: 600;
  line-height: 1.35;
  color: var(--accent-deep);
  transition: font-size 0.55s var(--ease-out);
}

.card--focus .tagline {
  margin-top: 8px;
  font-size: 19px;
}

.bullets {
  margin: 16px 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 10px;
}

.bullets li {
  position: relative;
  padding-left: 24px;
  font-size: clamp(14px, 1.15vw, 17px);
  line-height: 1.5;
  color: var(--ink-2);
  transition: font-size 0.55s var(--ease-out);
}

.bullets li::before {
  content: '';
  position: absolute;
  left: 2px;
  top: 0.62em;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--accent);
}

.card--focus .bullets {
  margin-top: 16px;
  gap: 9px;
}

.card--focus .bullets li {
  padding-left: 28px;
  font-size: 17px;
  line-height: 1.4;
}

.card__stats {
  margin-top: auto;
  padding-top: 18px;
  grid-template-rows: repeat(3, 40px);
  align-content: end;
}

.card--focus .card__stats {
  padding-top: 16px;
  grid-template-rows: repeat(3, 42px);
}
</style>
