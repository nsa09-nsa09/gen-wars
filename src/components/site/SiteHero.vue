<script setup lang="ts">
import { TICKER } from '../../data/generations'

const emit = defineEmits<{ (e: 'present'): void }>()

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <section id="top" class="hero">
    <div class="hero__panel glass">
      <div class="hero__copy">
        <p class="kicker">4 generations · 1 broken system</p>

        <h1 class="hero__title display">
          <span class="hero__line">Immerse in the</span>
          <span class="hero__line hero__accent">Gen&nbsp;Wars</span>
        </h1>

        <p class="hero__sub">
          Millennials built Instagram, the app economy and the AI. Then the ladder they climbed stopped
          working — and Gen Z walked into a job market that had already been automated.
        </p>

        <div class="hero__actions">
          <button class="btn-pill" @click="scrollTo('overview')">
            Let's explore <span class="btn-pill__go">↗</span>
          </button>
          <button class="btn-pill hero__pill--ghost" @click="emit('present')">
            Watch the deck <span class="btn-pill__go">▶</span>
          </button>
        </div>
      </div>

      <div class="hero__tiles">
        <div class="tile glass-strong tile--a">
          <span class="tile__num">04</span>
          <span class="tile__label">Generations</span>
        </div>
        <div class="tile glass-strong tile--b">
          <span class="tile__num">80</span>
          <span class="tile__label">Years covered</span>
        </div>
        <div class="tile glass-strong tile--c">
          <span class="tile__num">07</span>
          <span class="tile__label">Metrics compared</span>
          <span class="tile__go">↗</span>
        </div>
      </div>
    </div>

    <div class="ticker glass-strong" aria-hidden="true">
      <div class="ticker__track">
        <span>{{ TICKER }}</span>
        <span>{{ TICKER }}</span>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  min-height: 100svh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: clamp(16px, 2vw, 26px);
  padding: clamp(120px, 13vw, 190px) clamp(16px, 4vw, 60px) clamp(30px, 4vw, 56px);
}

.hero__panel {
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  gap: clamp(24px, 4vw, 60px);
  align-items: center;
  padding: clamp(26px, 3.4vw, 54px);
}

.hero__title {
  margin: 14px 0 0;
  font-size: clamp(40px, 6.4vw, 94px);
  line-height: 0.98;
  color: var(--ink);
}

.hero__line {
  display: block;
  white-space: nowrap;
}

.hero__accent {
  color: var(--accent-deep);
}

.hero__sub {
  max-width: 620px;
  margin: clamp(16px, 2vw, 26px) 0 0;
  font-size: clamp(15px, 1.25vw, 19px);
  line-height: 1.62;
  color: var(--ink-2);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: clamp(22px, 2.8vw, 36px);
}

.hero__pill--ghost {
  background: var(--glass-strong);
}

/* overlapping stat tiles, like the reference's episode / chapter cluster */
.hero__tiles {
  position: relative;
  display: grid;
  gap: 14px;
  padding: 10px 0;
}

.tile {
  display: grid;
  gap: 2px;
  padding: 20px 24px;
  border-radius: var(--r-md);
}

.tile--a {
  width: min(100%, 240px);
  justify-self: start;
}

.tile--b {
  width: min(100%, 250px);
  justify-self: end;
  margin-top: -6px;
}

.tile--c {
  position: relative;
  width: min(100%, 290px);
  justify-self: center;
  padding-right: 62px;
}

.tile__num {
  font-family: var(--font-display);
  font-size: 40px;
  line-height: 1;
  color: var(--ink);
}

.tile__label {
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
}

.tile__go {
  position: absolute;
  right: 16px;
  bottom: 16px;
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  font-size: 14px;
  color: var(--ink);
  background: var(--accent);
  border-radius: 50%;
}

/* ── ticker ─────────────────────────────────────────────── */
.ticker {
  overflow: hidden;
  padding: 12px 0;
  border-radius: var(--r-pill);
}

.ticker__track {
  display: flex;
  width: max-content;
  animation: marquee 34s linear infinite;
}

.ticker__track span {
  padding-right: 40px;
  font-size: clamp(11px, 1vw, 14px);
  font-weight: 500;
  letter-spacing: 0.24em;
  white-space: nowrap;
  color: var(--muted);
}

@keyframes marquee {
  to {
    transform: translate3d(-50%, 0, 0);
  }
}

@media (max-width: 980px) {
  .hero__panel {
    grid-template-columns: 1fr;
  }

  .tile--a,
  .tile--b,
  .tile--c {
    justify-self: stretch;
    width: 100%;
    margin-top: 0;
  }
}
</style>
