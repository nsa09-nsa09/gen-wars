import type { Directive } from 'vue'

/**
 * v-reveal — adds `is-revealed` the first time an element scrolls into view.
 * Optional binding value is a stagger index: `v-reveal="2"`.
 */
export const vReveal: Directive<HTMLElement, number | undefined> = {
  mounted(el, binding) {
    el.classList.add('reveal')
    if (binding.value) el.style.setProperty('--reveal-i', String(binding.value))

    if (!('IntersectionObserver' in window)) {
      el.classList.add('is-revealed')
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          el.classList.add('is-revealed')
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.15 },
    )
    io.observe(el)
    ;(el as HTMLElement & { _io?: IntersectionObserver })._io = io
  },
  unmounted(el) {
    ;(el as HTMLElement & { _io?: IntersectionObserver })._io?.disconnect()
  },
}
