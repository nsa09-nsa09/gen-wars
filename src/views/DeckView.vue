<script setup lang="ts">
import { computed } from 'vue'
import Stage from '../components/Stage.vue'
import FxLayer from '../components/FxLayer.vue'
import HudRail from '../components/HudRail.vue'
import SiteHeader from '../components/SiteHeader.vue'
import DeckHud from '../components/DeckHud.vue'
import CompareRow from '../components/CompareRow.vue'
import IntroSlide from '../components/slides/IntroSlide.vue'
import OutroSlide from '../components/slides/OutroSlide.vue'
import { onBeforeUnmount, onMounted } from 'vue'
import { useDeck } from '../composables/useDeck'
import { SLIDES, SLIDE_OF_GEN } from '../data/generations'
import type { GenId } from '../types'

defineEmits<{ (e: 'exit'): void }>()

const {
  current,
  slide,
  total,
  cutting,
  overview,
  chrome,
  playing,
  goTo,
  next,
  prev,
  navigate,
  togglePlay,
  toggleFullscreen,
} = useDeck()

/** Which generation the row focuses — null on the compare slide. */
const activeGen = computed<GenId | null>(() => slide.value.gen ?? null)

/** Intro and outro cover the row instead of sharing it. */
const isTitle = computed(() => slide.value.kind === 'intro' || slide.value.kind === 'outro')
const titleComponent = computed(() => {
  if (slide.value.kind === 'intro') return IntroSlide
  if (slide.value.kind === 'outro') return OutroSlide
  return null
})

onMounted(() => document.documentElement.classList.add('deck-mode'))
onBeforeUnmount(() => document.documentElement.classList.remove('deck-mode'))

function onFocus(gen: GenId) {
  navigate(() => goTo(SLIDE_OF_GEN[gen]))
}

function onStageClick(e: MouseEvent) {
  if (overview.value) return
  const target = e.target as HTMLElement
  if (target.closest('.site-header, .hud, .overview, .card')) return
  const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
  navigate(e.clientX - rect.left < rect.width / 2 ? prev : next)
}
</script>

<template>
  <Stage>
    <div class="deck" @click="onStageClick">
      <FxLayer variant="back" :floor="isTitle" />

      <HudRail side="left" />
      <HudRail side="right" :index="current" :total="total" :label="slide.label" />

      <main class="deck__row" :class="{ 'deck__row--full': !chrome, 'deck__row--back': isTitle }">
        <CompareRow :active="activeGen" @focus="onFocus" />
      </main>

      <Transition name="title" mode="out-in">
        <component :is="titleComponent" v-if="titleComponent" :key="slide.kind" class="title-layer" />
      </Transition>

      <Transition name="chrome">
        <SiteHeader
          v-if="chrome"
          :active="activeGen"
          :playing="playing"
          @go="(i: number) => navigate(() => goTo(i))"
          @play="togglePlay"
          @fullscreen="toggleFullscreen"
        />
      </Transition>

      <Transition name="chrome">
        <DeckHud
          v-if="chrome"
          :current="current"
          :total="total"
          :label="slide.label"
          :playing="playing"
          @go="(i: number) => navigate(() => goTo(i))"
          @prev="navigate(prev)"
          @next="navigate(next)"
          @overview="overview = !overview"
        />
      </Transition>

      <div v-if="overview" class="overview" @click.self="overview = false">
        <p class="overview__title display">SLIDES</p>
        <div class="overview__grid">
          <button
            v-for="(s, i) in SLIDES"
            :key="i"
            class="thumb"
            :class="{ 'thumb--on': i === current }"
            @click="
              navigate(() => goTo(i));
              overview = false
            "
          >
            <span class="thumb__num">{{ String(i + 1).padStart(2, '0') }}</span>
            <span class="thumb__label display">{{ s.label }}</span>
          </button>
        </div>
        <p class="kicker overview__hint">
          ← → space · 1–7 jump · G grid · H hide ui · P autoplay · F fullscreen
        </p>
      </div>

      <button v-if="chrome" class="exit btn-ghost" @click.stop="$emit('exit')">✕ Exit deck</button>

      <FxLayer variant="front" :cutting="cutting" />
    </div>
  </Stage>
</template>

<style scoped>
.deck {
  position: absolute;
  inset: 0;
  cursor: crosshair;
}

.exit {
  position: absolute;
  top: 116px;
  right: calc(var(--rail-w) + 22px);
  z-index: 55;
  height: 36px;
  font-size: 12px;
}

/* The compare row never unmounts — it only resizes and steps back for title slides. */
.deck__row {
  position: absolute;
  top: 74px;
  right: var(--rail-w);
  bottom: 78px;
  left: var(--rail-w);
  z-index: 10;
  transition:
    top 0.45s var(--ease-out),
    bottom 0.45s var(--ease-out),
    opacity 0.45s var(--ease-out),
    transform 0.45s var(--ease-out),
    filter 0.45s var(--ease-out);
}

.deck__row--full {
  top: 0;
  bottom: 0;
}

.deck__row--back {
  opacity: 0;
  transform: scale(0.94) translate3d(0, 30px, 0);
  filter: blur(12px);
  pointer-events: none;
}

.title-layer {
  position: absolute;
  inset: 0 var(--rail-w);
  z-index: 20;
}

.title-enter-active,
.title-leave-active {
  transition:
    opacity 0.35s var(--ease-out),
    transform 0.35s var(--ease-out);
}

.title-enter-from,
.title-leave-to {
  opacity: 0;
  transform: scale(1.03);
}

.chrome-enter-active,
.chrome-leave-active {
  transition:
    opacity 0.3s var(--ease-out),
    transform 0.3s var(--ease-out);
}

.chrome-enter-from,
.chrome-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}

.hud.chrome-enter-from,
.hud.chrome-leave-to {
  transform: translateY(12px);
}

/* ── overview ─────────────────────────────────────────── */
.overview {
  position: absolute;
  inset: 0;
  z-index: 60;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 34px;
  padding: 80px;
  background: rgba(245, 240, 231, 0.9);
  backdrop-filter: var(--blur);
  animation: riseIn 0.3s var(--ease-out) both;
}

.overview__title {
  margin: 0;
  font-size: 68px;
  letter-spacing: 0.2em;
  color: var(--ink);
}

.overview__grid {
  display: grid;
  grid-template-columns: repeat(4, 320px);
  gap: 22px;
}

.thumb {
  position: relative;
  height: 180px;
  padding: 20px;
  text-align: left;
  border: 1px solid var(--glass-border);
  border-radius: var(--r-md);
  background: var(--glass-strong);
  transition:
    transform 0.22s var(--ease-out),
    border-color 0.22s var(--ease-out);
}

.thumb:hover {
  transform: translateY(-6px);
  border-color: var(--accent);
  box-shadow: var(--glow-amber);
}

.thumb--on {
  border-color: var(--accent);
  box-shadow: var(--glow-amber);
}

.thumb__num {
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.2em;
  color: var(--muted);
}

.thumb__label {
  display: block;
  margin-top: 16px;
  font-size: 38px;
  color: var(--ink);
}

.overview__hint {
  margin: 0;
  font-size: 15px;
}
</style>
