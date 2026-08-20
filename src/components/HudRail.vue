<script setup lang="ts">
defineProps<{
  side: 'left' | 'right'
  /** Right rail prints the live slide readout. */
  index?: number
  total?: number
  label?: string
}>()
</script>

<template>
  <aside class="rail" :class="`rail--${side}`" aria-hidden="true">
    <span class="mark">+</span>

    <template v-if="side === 'left'">
      <span class="tick">//</span>
      <p class="vtext vtext--strong">GEN//WARS — GENERATIONAL SYSTEM REPORT</p>
      <span class="tick">//</span>
      <p class="vtext">ARCHIVE 1946 / 2013+</p>
      <span class="mark mark--dim">+</span>
    </template>

    <template v-else>
      <span class="chip">[SYS_OK]</span>
      <p class="vtext vtext--strong">// DESIGN_MODE</p>
      <span class="tick">//</span>
      <p class="vtext">
        SLIDE {{ String((index ?? 0) + 1).padStart(2, '0') }}/{{ String(total ?? 0).padStart(2, '0') }}
        · {{ label }}
      </p>
      <span class="mark mark--dim">+</span>
    </template>

    <span class="mark">+</span>
  </aside>
</template>

<style scoped>
.rail {
  position: absolute;
  top: 0;
  bottom: 0;
  z-index: 45;
  width: var(--rail-w);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 14px;
  padding: 14px 0;
  pointer-events: none;
}

.rail--left {
  left: 0;
}

.rail--right {
  right: 0;
}

/* grid markers */
.mark {
  font-family: var(--font-ui);
  font-size: 15px;
  line-height: 1;
  color: var(--accent);
  text-shadow: var(--glow-amber);
}

.mark--dim {
  color: var(--glass-line);
  text-shadow: none;
}

.tick {
  font-family: var(--font-ui);
  font-size: 11px;
  letter-spacing: 0.1em;
  color: rgba(150, 130, 90, 0.6);
}

.chip {
  padding: 10px 5px;
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.18em;
  color: var(--ink);
  background: var(--accent-soft);
  border: 1px solid var(--glass-border);
  border-radius: var(--r-pill);
  writing-mode: vertical-rl;
  text-orientation: mixed;
}

/* vertical micro-typography */
.vtext {
  margin: 0;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  white-space: nowrap;
  color: var(--muted);
  writing-mode: vertical-rl;
  text-orientation: mixed;
}

.vtext--strong {
  color: var(--accent);
  text-shadow: var(--glow-amber);
}
</style>
