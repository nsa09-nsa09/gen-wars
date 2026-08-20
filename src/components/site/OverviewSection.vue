<script setup lang="ts">
import GenCard from '../GenCard.vue'
import { COMPARE_HEADLINE, COMPARE_KICKER, GENERATIONS } from '../../data/generations'

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <section id="overview" class="section">
    <header class="section__head">
      <p class="kicker">{{ COMPARE_KICKER }}</p>
      <h2 class="section__title display">{{ COMPARE_HEADLINE }}</h2>
      <p class="section__lead">
        Four cohorts, one economy. Same three questions asked of each — who owned a home, how the work
        was found, how much of the day the screen took.
      </p>
    </header>

    <div class="cards">
      <div v-for="(gen, i) in GENERATIONS" :key="gen.id" v-reveal="i" class="cards__cell">
        <GenCard :gen="gen" :index="i" state="equal" variant="site" @focus="scrollTo(gen.id)" />
      </div>
    </div>
  </section>
</template>

<style scoped>
.cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: clamp(14px, 1.6vw, 24px);
}

.cards__cell {
  min-width: 0;
}

@media (max-width: 1280px) {
  .cards {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 680px) {
  .cards {
    grid-template-columns: 1fr;
  }
}
</style>
