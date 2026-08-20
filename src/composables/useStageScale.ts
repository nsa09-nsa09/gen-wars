import { onBeforeUnmount, onMounted, ref } from 'vue'

const STAGE_W = 1920
const STAGE_H = 1080

/**
 * Scales the fixed 1920×1080 stage to fit the viewport so every slide stays
 * pixel-identical (and recordable) at any window size.
 */
export function useStageScale() {
  const scale = ref(1)

  function measure() {
    scale.value = Math.min(window.innerWidth / STAGE_W, window.innerHeight / STAGE_H)
  }

  onMounted(() => {
    measure()
    window.addEventListener('resize', measure)
  })

  onBeforeUnmount(() => window.removeEventListener('resize', measure))

  return { scale, STAGE_W, STAGE_H }
}
