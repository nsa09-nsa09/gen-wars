<script setup lang="ts">
import { TICKER } from '../../data/generations'
</script>

<template>
  <section class="intro">
    <p class="kicker anim-rise top">4 generations · 1 broken system</p>

    <h1 class="title display">Gen Wars</h1>

    <div class="rule anim-wipe" />

    <p class="names display anim-slam">
      BOOMER <span>·</span> MILLENNIAL <span>·</span> GEN&nbsp;Z <span>·</span> ALPHA
    </p>

    <p class="sub anim-rise">
      Who built the machine — and who got left holding it?
    </p>

    <div class="ticker" aria-hidden="true">
      <div class="ticker__track">
        <span>{{ TICKER }}</span>
        <span>{{ TICKER }}</span>
      </div>
    </div>

    <p class="hint kicker">press → to start</p>
  </section>
</template>

<style scoped>
.intro {
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 0 120px;
}

.top {
  margin: 0 0 26px;
  animation-delay: 60ms;
}

.title {
  margin: 0;
  font-size: var(--t-mega);
  color: var(--ink);
}

.rule {
  width: 760px;
  height: 4px;
  margin: 34px 0 26px;
  background: linear-gradient(90deg, transparent, var(--accent), var(--accent-deep), transparent);
  border-radius: var(--r-pill);
  animation-delay: 220ms;
}

.names {
  margin: 0;
  font-size: 44px;
  letter-spacing: 0.14em;
  color: var(--accent);
  text-shadow: var(--glow-amber);
  animation-delay: 260ms;
}

.names span {
  color: var(--accent);
}

.sub {
  margin: 30px 0 0;
  font-size: 26px;
  letter-spacing: 0.02em;
  color: var(--muted);
  animation-delay: 420ms;
}

.ticker {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 168px;
  overflow: hidden;
  padding: 12px 0;
  margin: 0 60px;
  border-radius: var(--r-pill);
  border: 1px solid var(--glass-border);
  background: var(--glass-strong);
  backdrop-filter: var(--blur);
  -webkit-backdrop-filter: var(--blur);
}

.ticker__track {
  display: flex;
  width: max-content;
  animation: marquee 26s linear infinite;
}

.ticker__track span {
  font-size: 16px;
  font-weight: 500;
  letter-spacing: 0.2em;
  white-space: nowrap;
  color: var(--muted);
  padding-right: 40px;
}

@keyframes marquee {
  to {
    transform: translate3d(-50%, 0, 0);
  }
}

.hint {
  position: absolute;
  bottom: 96px;
  margin: 0;
  animation: blink 1.8s steps(2, end) infinite;
}

@keyframes blink {
  50% {
    opacity: 0.25;
  }
}
</style>
