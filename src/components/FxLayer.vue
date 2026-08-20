<script setup lang="ts">
import BackdropLayer from './BackdropLayer.vue'

withDefaults(
  defineProps<{
    /** 'back' = the blurred backdrop, 'front' = light leak + slide-change flash. */
    variant: 'back' | 'front'
    /** Front only: a warm flash on slide change. */
    cutting?: boolean
    /** Kept for API compatibility with the deck; the light theme has no floor grid. */
    floor?: boolean
  }>(),
  { cutting: false, floor: true },
)
</script>

<template>
  <BackdropLayer v-if="variant === 'back'" />

  <div v-else class="fx-front" :class="{ cutting }" aria-hidden="true">
    <div class="leak" />
    <div class="cutflash" />
  </div>
</template>

<style scoped>
.fx-front {
  position: absolute;
  inset: 0;
  pointer-events: none;
  z-index: 40;
}

/* soft warm light leak from the top-right, like sun through the glass */
.leak {
  position: absolute;
  inset: 0;
  background: radial-gradient(60% 45% at 88% 4%, rgba(255, 236, 190, 0.5) 0%, transparent 60%);
}

.cutflash {
  position: absolute;
  inset: 0;
  opacity: 0;
  background: rgba(255, 255, 255, 0.6);
}

.cutting .cutflash {
  animation: cut 0.18s ease-out 1;
}

@keyframes cut {
  0% {
    opacity: 0.55;
  }
  100% {
    opacity: 0;
  }
}
</style>
