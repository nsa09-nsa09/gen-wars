<script setup lang="ts">
import { GENERATIONS, SLIDE_OF_GEN } from '../data/generations'
import type { GenId } from '../types'

defineProps<{ active: GenId | null; playing: boolean }>()

const emit = defineEmits<{
  (e: 'go', index: number): void
  (e: 'play' | 'fullscreen'): void
}>()
</script>

<template>
  <header class="site-header">
    <button class="brand" @click="emit('go', 0)">
      <span class="brand__jp">世代戦争</span>
      <span class="brand__mark display">Gen Wars</span>
    </button>

    <nav class="nav" aria-label="Generations">
      <button
        v-for="(gen, i) in GENERATIONS"
        :key="gen.id"
        class="nav__item"
        :class="{ 'nav__item--on': gen.id === active }"
        :aria-current="gen.id === active"
        @click="emit('go', SLIDE_OF_GEN[gen.id])"
      >
        <span class="nav__idx">{{ String(i + 1).padStart(2, '0') }}</span>
        <span class="nav__name">{{ gen.name }}</span>
      </button>
    </nav>

    <div class="tools">
      <span class="chip">04 subjects</span>
      <button class="btn-amber" :aria-pressed="playing" @click="emit('play')">
        {{ playing ? '❚❚ Pause' : '▶ Play' }}
      </button>
      <button class="btn-ghost" @click="emit('fullscreen')">⛶ Full</button>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: absolute;
  top: 0;
  left: var(--rail-w);
  right: var(--rail-w);
  z-index: 50;
  height: 84px;
  padding: 0 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 26px;
  margin: 16px 16px 0;
  background: var(--glass-strong);
  border: 1px solid var(--glass-border);
  border-radius: var(--r-pill);
  backdrop-filter: var(--blur);
  -webkit-backdrop-filter: var(--blur);
  box-shadow: var(--shadow-card);
}

.brand {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 2px;
  letter-spacing: normal;
}

.brand__jp {
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.3em;
  color: var(--muted);
}

.brand__mark {
  font-size: 30px;
  color: var(--ink);
}


.brand__url {
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.22em;
  color: var(--muted);
}

.nav {
  display: flex;
  gap: 4px;
}

.nav__item {
  display: flex;
  align-items: baseline;
  gap: 8px;
  padding: 9px 16px;
  border: none;
  border-radius: var(--r-pill);
  background: transparent;
  transition:
    color 0.2s var(--ease-out),
    background 0.2s var(--ease-out),
    box-shadow 0.2s var(--ease-out);
}

.nav__idx {
  font-size: 10px;
  font-weight: 600;
  color: var(--muted);
}

.nav__name {
  font-size: 14px;
  font-weight: 500;
  color: var(--muted);
  transition: color 0.2s var(--ease-out);
}

.nav__item:hover {
  background: rgba(255, 255, 255, 0.6);
}

.nav__item:hover .nav__name {
  color: var(--ink);
}

.nav__item--on {
  background: var(--accent);
  box-shadow: var(--glow-amber);
}

.nav__item--on .nav__idx {
  color: var(--ink);
}

.nav__item--on .nav__name {
  color: var(--ink);
  text-shadow: var(--glow-amber);
}

.tools {
  display: flex;
  align-items: center;
  gap: 10px;
}
</style>
