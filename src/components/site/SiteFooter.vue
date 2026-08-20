<script setup lang="ts">
import { SITE_SECTIONS } from '../../data/generations'

const emit = defineEmits<{ (e: 'present'): void }>()

function go(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <footer class="footer">
    <div class="footer__grid glass-strong">
      <div>
        <p class="footer__mark display">Gen<span>·</span>Wars</p>
        <p class="footer__note">
          A generational comparison report. Built as a website, playable as a deck.
        </p>
        <button class="btn-pill footer__cta" @click="emit('present')">
          Presentation mode <span class="btn-pill__go">▶</span>
        </button>
      </div>

      <nav class="footer__nav" aria-label="Footer">
        <p class="footer__label">index</p>
        <button v-for="s in SITE_SECTIONS" :key="s.id" class="footer__link" @click="go(s.id)">
          {{ s.label }}
        </button>
      </nav>

      <dl class="footer__meta">
        <p class="footer__label">report</p>
        <div><dt>Build</dt><dd>v3.0</dd></div>
        <div><dt>Range</dt><dd>1946 — now</dd></div>
        <div><dt>Subjects</dt><dd>04</dd></div>
        <div><dt>Metrics</dt><dd class="footer__ok">07</dd></div>
      </dl>
    </div>

    <div class="footer__bar">
      <span>gen-change.com</span>
      <span>Designed as a light glass report</span>
      <span>© {{ new Date().getFullYear() }}</span>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: clamp(30px, 4vw, 60px) clamp(16px, 4vw, 60px) clamp(20px, 3vw, 40px);
}

.footer__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr) minmax(0, 1fr);
  gap: clamp(26px, 4vw, 60px);
  max-width: 1500px;
  margin: 0 auto;
  padding: clamp(28px, 3.4vw, 52px);
  border-radius: var(--r-lg);
}

.footer__mark {
  margin: 0;
  font-size: clamp(32px, 3.4vw, 48px);
  color: var(--ink);
}

.footer__mark span {
  color: var(--accent-deep);
}

.footer__note {
  max-width: 420px;
  margin: 14px 0 22px;
  font-size: 15px;
  line-height: 1.55;
  color: var(--muted);
}

.footer__cta {
  min-height: 56px;
}

.footer__label {
  margin: 0 0 14px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.22em;
  text-transform: uppercase;
  color: var(--muted);
}

.footer__nav {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 9px;
}

.footer__link {
  font-size: 14px;
  font-weight: 500;
  color: var(--muted);
  transition: color 0.2s var(--ease-out);
}

.footer__link:hover {
  color: var(--accent);
  text-shadow: var(--glow-amber);
}

.footer__meta {
  margin: 0;
}

.footer__meta > div {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding: 9px 0;
  border-bottom: 1px solid rgba(150, 130, 90, 0.18);
}

.footer__meta dt,
.footer__meta dd {
  margin: 0;
  font-size: 13px;
}

.footer__meta dt {
  font-weight: 500;
  color: var(--muted);
}

.footer__meta dd {
  font-weight: 700;
  color: var(--ink);
}

.footer__ok {
  color: var(--accent);
  text-shadow: var(--glow-amber);
}

.footer__bar {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 12px;
  padding: 22px clamp(6px, 1.4vw, 18px) 6px;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--muted);
}

@media (max-width: 900px) {
  .footer__grid {
    grid-template-columns: 1fr;
  }
}
</style>
