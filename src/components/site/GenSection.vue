<script setup lang="ts">
import GenPortrait from '../GenPortrait.vue'
import StatBars from '../StatBars.vue'
import type { Generation } from '../../types'

defineProps<{ gen: Generation; index: number }>()
</script>

<template>
  <section :id="gen.id" class="gen" :class="{ 'gen--flip': index % 2 === 1 }">
    <div class="gen__grid glass">
      <div v-reveal class="gen__media">
        <GenPortrait :gen="gen" :index="index" class="gen__portrait" />
        <div class="gen__tile glass-strong">
          <span class="gen__tile-num">{{ String(index + 1).padStart(2, '0') }}</span>
          <span class="gen__tile-label">{{ gen.years }}</span>
          <span class="gen__tile-go">↗</span>
        </div>
      </div>

      <div class="gen__body">
        <p v-reveal class="kicker gen__meta">
          {{ String(index + 1).padStart(2, '0') }} // {{ gen.name }} · {{ gen.years }}
        </p>

        <h2 v-reveal="1" class="gen__hook display">{{ gen.hook }}</h2>

        <p v-reveal="2" class="gen__tagline">{{ gen.tagline }}</p>

        <ul class="gen__bullets">
          <li v-for="(b, i) in gen.bullets" :key="i" v-reveal="i + 3">{{ b }}</li>
        </ul>

        <StatBars v-reveal="4" class="gen__stats" :stats="gen.stats" size="lg" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.gen {
  padding: clamp(30px, 4vw, 60px) clamp(16px, 4vw, 60px);
}

.gen__grid {
  display: grid;
  grid-template-columns: minmax(0, 420px) minmax(0, 1fr);
  gap: clamp(26px, 4vw, 70px);
  align-items: center;
  max-width: 1500px;
  margin: 0 auto;
  padding: clamp(24px, 3vw, 48px);
}

.gen--flip .gen__grid {
  grid-template-columns: minmax(0, 1fr) minmax(0, 420px);
}

.gen--flip .gen__media {
  position: relative;
  order: 2;
}

.gen__media {
  position: relative;
}

.gen__portrait {
  aspect-ratio: 4 / 5;
}

/* stat tile overlapping the portrait's bottom corner */
.gen__tile {
  position: absolute;
  right: -18px;
  bottom: -20px;
  display: grid;
  gap: 2px;
  min-width: 180px;
  padding: 16px 62px 16px 20px;
  border-radius: var(--r-md);
}

.gen__tile-num {
  font-family: var(--font-display);
  font-size: 34px;
  line-height: 1;
  color: var(--ink);
}

.gen__tile-label {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
}

.gen__tile-go {
  position: absolute;
  right: 14px;
  bottom: 14px;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  font-size: 13px;
  color: var(--ink);
  background: var(--accent);
  border-radius: 50%;
}


.gen__meta {
  margin: 0 0 clamp(12px, 1.6vw, 20px);
  font-size: clamp(11px, 1vw, 13px);
  letter-spacing: 0.24em;
}

.gen__hook {
  margin: 0;
  font-size: clamp(34px, 5vw, 74px);
  line-height: 1;
  white-space: pre-line;
  color: var(--ink);
}

.gen__tagline {
  margin: clamp(14px, 1.8vw, 22px) 0 0;
  font-size: clamp(15px, 1.4vw, 21px);
  font-weight: 600;
  color: var(--accent-deep);
}

.gen__bullets {
  margin: clamp(22px, 3vw, 36px) 0 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: clamp(12px, 1.4vw, 18px);
  max-width: 820px;
}

.gen__bullets li {
  position: relative;
  padding-left: 34px;
  font-size: clamp(15px, 1.35vw, 20px);
  line-height: 1.5;
  color: var(--ink-2);
}

.gen__bullets li::before {
  content: '';
  position: absolute;
  left: 2px;
  top: 0.6em;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--accent);
}

.gen__stats {
  margin-top: clamp(26px, 3.4vw, 44px);
  max-width: 680px;
}

@media (max-width: 900px) {
  .gen__grid,
  .gen--flip .gen__grid {
    grid-template-columns: 1fr;
  }

  .gen--flip .gen__media {
  position: relative;
    order: 0;
  }

  .gen__portrait {
    aspect-ratio: 4 / 3;
  }
}
</style>
