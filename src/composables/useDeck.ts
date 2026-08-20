import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { SLIDES } from '../data/generations'

/** Autoplay dwell time per slide. */
const AUTOPLAY_MS = 8000

/** Deck slides live under the #present route so the site never steals the hash back. */
const HASH_PREFIX = '#present'

function slideFromHash(): number {
  const match = window.location.hash.match(/(\d+)\s*$/)
  const n = match ? Number(match[1]) : NaN
  return Number.isInteger(n) && n >= 1 && n <= SLIDES.length ? n - 1 : 0
}

export function useDeck() {
  const current = ref(0)
  const overview = ref(false)
  /** Header + footer bars, hidden with H for clean recording. */
  const chrome = ref(true)
  const playing = ref(false)
  /** Drives the short RGB-split flash between slides. */
  const cutting = ref(false)

  const slide = computed(() => SLIDES[current.value])
  const total = SLIDES.length

  let cutTimer: number | undefined
  let playTimer: number | undefined

  function stopPlaying() {
    playing.value = false
    window.clearInterval(playTimer)
    playTimer = undefined
  }

  function goTo(index: number) {
    const next = Math.max(0, Math.min(total - 1, index))
    if (next === current.value) return
    current.value = next
    window.location.hash = `${HASH_PREFIX}/${next + 1}`

    cutting.value = true
    window.clearTimeout(cutTimer)
    cutTimer = window.setTimeout(() => (cutting.value = false), 140)
  }

  const next = () => goTo(current.value + 1)
  const prev = () => goTo(current.value - 1)

  /** Manual navigation always wins over autoplay. */
  function navigate(fn: () => void) {
    if (playing.value) stopPlaying()
    fn()
  }

  function togglePlay() {
    if (playing.value) {
      stopPlaying()
      return
    }
    playing.value = true
    if (current.value === total - 1) goTo(0)
    playTimer = window.setInterval(() => {
      if (current.value >= total - 1) {
        stopPlaying()
        return
      }
      next()
    }, AUTOPLAY_MS)
  }

  function toggleFullscreen() {
    if (document.fullscreenElement) void document.exitFullscreen()
    else void document.documentElement.requestFullscreen()
  }

  function onKey(e: KeyboardEvent) {
    switch (e.key) {
      case 'ArrowRight':
      case 'PageDown':
      case ' ':
        e.preventDefault()
        if (overview.value) overview.value = false
        else navigate(next)
        break
      case 'ArrowLeft':
      case 'PageUp':
        e.preventDefault()
        navigate(prev)
        break
      case 'Home':
        navigate(() => goTo(0))
        break
      case 'End':
        navigate(() => goTo(total - 1))
        break
      case 'g':
      case 'G':
        overview.value = !overview.value
        break
      case 'f':
      case 'F':
        toggleFullscreen()
        break
      case 'h':
      case 'H':
        chrome.value = !chrome.value
        break
      case 'p':
      case 'P':
        togglePlay()
        break
      case 'Escape':
        overview.value = false
        break
      default:
        if (/^[1-9]$/.test(e.key)) {
          overview.value = false
          navigate(() => goTo(Number(e.key) - 1))
        }
    }
  }

  function onHashChange() {
    const target = slideFromHash()
    if (target !== current.value) goTo(target)
  }

  onMounted(() => {
    current.value = slideFromHash()
    window.addEventListener('keydown', onKey)
    window.addEventListener('hashchange', onHashChange)
  })

  onBeforeUnmount(() => {
    window.clearTimeout(cutTimer)
    window.clearInterval(playTimer)
    window.removeEventListener('keydown', onKey)
    window.removeEventListener('hashchange', onHashChange)
  })

  return {
    current,
    slide,
    total,
    cutting,
    overview,
    chrome,
    playing,
    goTo,
    next,
    prev,
    navigate,
    togglePlay,
    toggleFullscreen,
  }
}
