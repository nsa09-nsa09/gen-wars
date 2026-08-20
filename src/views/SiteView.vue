<script setup lang="ts">
import BackdropLayer from '../components/BackdropLayer.vue'
import SiteNav from '../components/site/SiteNav.vue'
import SiteRail from '../components/site/SiteRail.vue'
import SiteHero from '../components/site/SiteHero.vue'
import OverviewSection from '../components/site/OverviewSection.vue'
import GenSection from '../components/site/GenSection.vue'
import CompareTable from '../components/site/CompareTable.vue'
import VerdictSection from '../components/site/VerdictSection.vue'
import SiteFooter from '../components/site/SiteFooter.vue'
import { GENERATIONS, SITE_SECTIONS } from '../data/generations'
import { useScrollSpy } from '../composables/useScrollSpy'

defineEmits<{ (e: 'present'): void }>()

const { active, progress } = useScrollSpy(['top', ...SITE_SECTIONS.map((s) => s.id)])
</script>

<template>
  <div class="site">
    <BackdropLayer />

    <SiteRail :active="active" />
    <SiteNav :active="active" :progress="progress" @present="$emit('present')" />

    <main class="site__main">
      <SiteHero @present="$emit('present')" />
      <OverviewSection />
      <GenSection v-for="(gen, i) in GENERATIONS" :key="gen.id" :gen="gen" :index="i" />
      <CompareTable />
      <VerdictSection />
    </main>

    <SiteFooter @present="$emit('present')" />
  </div>
</template>

<style scoped>
.site {
  position: relative;
  min-height: 100%;
  padding-left: var(--rail-w);
}

.site__main {
  position: relative;
  z-index: 1;
}

@media (max-width: 1100px) {
  .site {
    padding-left: 0;
  }
}
</style>
