<script setup lang="ts">
import { GENERATIONS, VERDICT_LINES } from '../../data/generations'
</script>

<template>
  <section id="verdict" class="section section--verdict">
    <header class="section__head">
      <p class="kicker">the verdict</p>
      <h2 class="section__title display">So who broke&#10;the system?</h2>
    </header>

    <ol class="lines glass-strong">
      <li v-for="(line, i) in VERDICT_LINES" :key="i" v-reveal="i" class="line">
        <span class="line__idx">{{ String(i + 1).padStart(2, '0') }}</span>
        <span class="line__gen">{{ GENERATIONS[i]?.name }}</span>
        <p class="line__text">{{ line }}</p>
      </li>
    </ol>

    <p v-reveal class="punch display">NOBODY BROKE IT. EVERYBODY BUILT IT.</p>

    <p class="disclaimer">
      vibes, not sociology — figures are rounded pop-stats, argue in the comments
    </p>
  </section>
</template>

<style scoped>


.lines {
  margin: 0;
  padding: clamp(10px, 1.4vw, 22px) clamp(18px, 2.4vw, 40px);
  list-style: none;
  border-radius: var(--r-lg);
}

.line {
  display: grid;
  grid-template-columns: 70px 200px minmax(0, 1fr);
  gap: clamp(14px, 2vw, 30px);
  align-items: baseline;
  padding: clamp(16px, 2vw, 26px) 0;
  border-bottom: 1px solid rgba(150, 130, 90, 0.16);
  transition: background 0.25s var(--ease-out);
}

.line:last-child {
  border-bottom: none;
}

.line:hover {
  background: rgba(255, 255, 255, 0.45);
}

.line__idx {
  font-family: var(--font-display);
  font-size: 22px;
  color: var(--accent);
}

.line__gen {
  font-family: var(--font-display);
  font-size: clamp(18px, 2vw, 30px);
  text-transform: uppercase;
  color: var(--accent);
  text-shadow: var(--glow-amber);
}

.line__text {
  margin: 0;
  font-size: clamp(15px, 1.35vw, 21px);
  line-height: 1.5;
  color: var(--ink-2);
}

.punch {
  margin: clamp(34px, 5vw, 64px) 0 0;
  font-size: clamp(28px, 4.6vw, 72px);
  line-height: 1.02;
  background: linear-gradient(100deg, var(--ink) 0%, var(--accent-deep) 60%, var(--accent) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.disclaimer {
  margin: clamp(20px, 2.6vw, 34px) 0 0;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.1em;
  color: var(--muted);
}

@media (max-width: 860px) {
  .line {
    grid-template-columns: 44px minmax(0, 1fr);
  }

  .line__gen {
    grid-column: 2;
  }

  .line__text {
    grid-column: 2;
  }
}
</style>
