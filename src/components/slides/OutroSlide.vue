<script setup lang="ts">
import { VERDICT_LINES } from '../../data/generations'
</script>

<template>
  <section class="outro">
    <p class="kicker anim-rise">the verdict</p>

    <h2 class="title display">So who broke&#10;the system?
    </h2>

    <ul class="lines">
      <li v-for="(line, i) in VERDICT_LINES" :key="i" :style="{ '--i': i }">{{ line }}</li>
    </ul>

    <p class="punch display">NOBODY BROKE IT. EVERYBODY BUILT IT.</p>

    <p class="disclaimer">vibes, not sociology — numbers are rounded pop-stats, argue in the comments</p>
  </section>
</template>

<style scoped>
.outro {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 0 160px 90px;
}

.title {
  margin: 18px 0 40px;
  font-size: 128px;
  white-space: pre-line;
  color: var(--ink);
}

.lines {
  margin: 0;
  padding: 0;
  list-style: none;
  display: grid;
  gap: 16px;
  max-width: 1340px;
}

.lines li {
  font-size: 27px;
  line-height: 1.35;
  color: var(--ink-2);
  padding-bottom: 16px;
  border-bottom: 1px solid rgba(150, 130, 90, 0.2);
  animation: riseIn 0.55s var(--ease-out) both;
  animation-delay: calc(300ms + var(--i) * 130ms);
}

.punch {
  margin: 46px 0 0;
  font-size: 58px;
  letter-spacing: 0.02em;
  animation: slamIn 0.6s var(--ease-snap) both;
  animation-delay: 900ms;
  background: linear-gradient(100deg, var(--ink) 0%, var(--accent-deep) 60%, var(--accent) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.disclaimer {
  position: absolute;
  bottom: 96px;
  margin: 0;
  font-family: var(--font-ui);
  font-size: 15px;
  letter-spacing: 0.18em;
  color: var(--muted);
  opacity: 0.75;
}
</style>
