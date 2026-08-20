import { onBeforeUnmount, onMounted, ref } from 'vue'

/**
 * Tracks which section owns the viewport and how far the page has scrolled,
 * for the sticky nav's active link and progress bar.
 */
export function useScrollSpy(ids: string[]) {
  const active = ref(ids[0] ?? '')
  const progress = ref(0)

  let io: IntersectionObserver | undefined
  let raf = 0

  function onScroll() {
    if (raf) return
    raf = requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      progress.value = max > 0 ? Math.min(1, window.scrollY / max) : 0
      raf = 0
    })
  }

  onMounted(() => {
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    io = new IntersectionObserver(
      (entries) => {
        // the entry closest to the top third of the viewport wins
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]?.target.id) active.value = visible[0].target.id
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0 },
    )

    for (const id of ids) {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    }
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
    if (raf) cancelAnimationFrame(raf)
    io?.disconnect()
  })

  return { active, progress }
}
