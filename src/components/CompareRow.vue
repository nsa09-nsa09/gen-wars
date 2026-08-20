<script setup lang="ts">
import { computed } from 'vue'
import GenCard from './GenCard.vue'
import { COMPARE_HEADLINE, COMPARE_KICKER, GENERATIONS } from '../data/generations'
import type { CardState, GenId } from '../types'

const props = defineProps<{
  /** null = compare view, all four cards equal. */
  active: GenId | null
}>()

defineEmits<{ (e: 'focus', gen: GenId): void }>()

const activeIndex = computed(() =>
  props.active ? GENERATIONS.findIndex((g) => g.id === props.active) : -1,
)

/** The focused card takes 2.4fr, the rest 1fr — transitioned, so the row never remounts. */
const columns = computed(() =>
  GENERATIONS.map((_, i) => (i === activeIndex.value ? '3.2fr' : '1fr')).join(' '),
)

function stateFor(index: number): CardState {
  if (activeIndex.value === -1) return 'equal'
  return index === activeIndex.value ? 'focus' : 'muted'
}

const headline = computed(() => {
  const gen = GENERATIONS[activeIndex.value]
  return gen
    ? { key: gen.id, kicker: `${gen.name} · ${gen.years}`, text: gen.hook }
    : { key: 'all', kicker: COMPARE_KICKER, text: COMPARE_HEADLINE }
})
</script>

<template>
  <section class="compare">
    <Transition name="head" mode="out-in">
      <header :key="headline.key" class="head">
        <p class="kicker">{{ headline.kicker }}</p>
        <h2 class="hook display">{{ headline.text }}</h2>
      </header>
    </Transition>

    <div class="row" :style="{ gridTemplateColumns: columns }">
      <GenCard
        v-for="(gen, i) in GENERATIONS"
        :key="gen.id"
        :gen="gen"
        :index="i"
        :state="stateFor(i)"
        @focus="$emit('focus', gen.id)"
      />
    </div>
  </section>
</template>

<style scoped>
.compare {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  padding: 24px 34px 22px;
}

/* ── headline ─────────────────────────────────────────── */
.head {
  height: 170px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.head .kicker {
  margin: 0 0 10px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.24em;
  color: var(--muted);
}

.hook {
  margin: 0;
  font-size: 50px;
  line-height: 1.02;
  white-space: pre-line;
  color: var(--ink);
}


.head-enter-active,
.head-leave-active {
  transition:
    opacity 0.28s var(--ease-out),
    transform 0.28s var(--ease-out);
}

.head-enter-from {
  opacity: 0;
  transform: translate3d(0, 26px, 0);
}

.head-leave-to {
  opacity: 0;
  transform: translate3d(0, -18px, 0);
}

/* ── row ──────────────────────────────────────────────── */
.row {
  flex: 1;
  display: grid;
  grid-template-rows: 1fr;
  gap: 20px;
  min-height: 0;
  padding-top: 4px;
  transition: grid-template-columns 0.6s var(--ease-out);
}
</style>
