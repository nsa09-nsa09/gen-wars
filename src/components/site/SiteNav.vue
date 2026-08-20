<script setup lang="ts">
import { ref } from 'vue'
import { SITE_SECTIONS } from '../../data/generations'

defineProps<{ active: string; progress: number }>()
const emit = defineEmits<{ (e: 'present'): void }>()

const open = ref(false)

function go(id: string) {
  open.value = false
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <header class="nav">
    <div class="nav__bar glass-strong">
      <a class="brand" href="#top" @click.prevent="go('top')">
        <span class="brand__jp">世代戦争</span>
        <span class="brand__mark display">Gen Wars</span>
      </a>

      <nav class="links" :class="{ 'links--open': open }" aria-label="Sections">
        <button
          v-for="s in SITE_SECTIONS"
          :key="s.id"
          class="link"
          :class="{ 'link--on': active === s.id }"
          @click="go(s.id)"
        >
          {{ s.label }}
        </button>
      </nav>

      <div class="tools">
        <span class="chip nav__chip">04 subjects</span>
        <button class="btn-amber nav__cta" @click="emit('present')">
          Present <span class="nav__go">↗</span>
        </button>
        <button class="burger btn-round" :aria-expanded="open" @click="open = !open">
          {{ open ? '✕' : '☰' }}
        </button>
      </div>

      <div class="progress" aria-hidden="true">
        <span class="progress__fill" :style="{ transform: `scaleX(${progress})` }" />
      </div>
    </div>
  </header>
</template>

<style scoped>
.nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 80;
  padding: clamp(12px, 1.6vw, 22px) clamp(12px, 3vw, 34px)
    clamp(12px, 1.6vw, 22px) calc(var(--rail-w) + clamp(6px, 1vw, 14px));
}

.nav__bar {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  height: 76px;
  padding: 0 12px 0 28px;
  border-radius: var(--r-pill);
}

.brand {
  display: flex;
  flex-direction: column;
  gap: 1px;
  text-decoration: none;
}

.brand__jp {
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.32em;
  color: var(--muted);
}

.brand__mark {
  font-size: clamp(22px, 2.2vw, 30px);
  line-height: 1;
  color: var(--ink);
}

.links {
  display: flex;
  align-items: center;
  gap: 4px;
}

.link {
  padding: 10px clamp(10px, 1.1vw, 17px);
  font-size: 13px;
  font-weight: 500;
  color: var(--muted);
  border-radius: var(--r-pill);
  transition:
    color 0.22s var(--ease-out),
    background 0.22s var(--ease-out);
}

.link:hover {
  color: var(--ink);
  background: rgba(255, 255, 255, 0.6);
}

.link--on {
  color: var(--ink);
  background: var(--accent);
  box-shadow: var(--glow-amber);
}

.tools {
  display: flex;
  align-items: center;
  gap: 10px;
}

.nav__cta {
  height: 48px;
  padding-right: 8px;
}

.nav__go {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  font-size: 14px;
  background: var(--glass-solid);
  border-radius: 50%;
}

.burger {
  display: none;
  width: 46px;
  height: 46px;
}

/* scroll progress rides the bottom edge of the capsule */
.progress {
  position: absolute;
  left: 28px;
  right: 28px;
  bottom: 0;
  height: 3px;
  border-radius: var(--r-pill);
  background: rgba(150, 130, 90, 0.16);
  overflow: hidden;
}

.progress__fill {
  display: block;
  height: 100%;
  border-radius: var(--r-pill);
  background: linear-gradient(90deg, var(--accent) 0%, var(--accent-deep) 100%);
  transform-origin: 0 50%;
  transition: transform 0.1s linear;
}

@media (max-width: 1100px) {
  .nav {
    padding-left: clamp(12px, 3vw, 34px);
  }

  .nav__chip {
    display: none;
  }

  .burger {
    display: grid;
  }

  .links {
    position: absolute;
    top: calc(100% + 10px);
    left: 0;
    right: 0;
    display: none;
    flex-direction: column;
    align-items: stretch;
    gap: 2px;
    padding: 12px;
    background: var(--glass-strong);
    border: 1px solid var(--glass-border);
    border-radius: var(--r-lg);
    backdrop-filter: var(--blur);
    -webkit-backdrop-filter: var(--blur);
    box-shadow: var(--shadow-soft);
  }

  .links--open {
    display: flex;
  }

  .link {
    padding: 13px 18px;
    text-align: left;
  }
}
</style>
