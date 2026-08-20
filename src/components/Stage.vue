<script setup lang="ts">
import { computed } from 'vue'
import { useStageScale } from '../composables/useStageScale'

const { scale, STAGE_W, STAGE_H } = useStageScale()

const style = computed(() => ({
  width: `${STAGE_W}px`,
  height: `${STAGE_H}px`,
  transform: `translate(-50%, -50%) scale(${scale.value})`,
}))
</script>

<template>
  <div class="stage-frame">
    <div class="stage" :style="style">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.stage-frame {
  position: fixed;
  inset: 0;
  background: #d9d2c6;
  overflow: hidden;
}

.stage {
  position: absolute;
  top: 50%;
  left: 50%;
  transform-origin: center center;
  background: var(--bg-base);
  overflow: hidden;
  isolation: isolate;
  border-radius: var(--r-lg);
  box-shadow: var(--shadow-lift);
}
</style>
