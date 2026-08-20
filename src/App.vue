<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import SiteView from './views/SiteView.vue'
import DeckView from './views/DeckView.vue'

/** The site is the product; the deck is presentation mode, reachable at #present. */
const presenting = ref(false)

function syncFromHash() {
  presenting.value = window.location.hash.startsWith('#present')
}

function present() {
  window.location.hash = '#present'
  presenting.value = true
}

function exit() {
  const back = window.location.pathname + window.location.search
  history.replaceState(null, '', back)
  presenting.value = false
}

onMounted(() => {
  syncFromHash()
  window.addEventListener('hashchange', syncFromHash)
})

onBeforeUnmount(() => window.removeEventListener('hashchange', syncFromHash))
</script>

<template>
  <DeckView v-if="presenting" @exit="exit" />
  <SiteView v-else @present="present" />
</template>
