<script setup lang="ts">
defineProps<{ active: string }>()

/** The reference's floating icon column — each dot jumps to a section. */
const ITEMS = [
  { id: 'top', icon: '⌂', label: 'Top' },
  { id: 'overview', icon: '⌗', label: 'Overview' },
  { id: 'millennial', icon: '✦', label: 'Generations' },
  { id: 'matrix', icon: '⌘', label: 'Matrix' },
  { id: 'verdict', icon: '❏', label: 'Verdict' },
]

function go(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <aside class="rail">
    <button
      v-for="item in ITEMS"
      :key="item.id"
      class="btn-round rail__btn"
      :class="{ 'btn-round--on': active === item.id }"
      :title="item.label"
      :aria-label="item.label"
      @click="go(item.id)"
    >
      {{ item.icon }}
    </button>
  </aside>
</template>

<style scoped>
.rail {
  position: fixed;
  top: 50%;
  left: clamp(14px, 1.8vw, 26px);
  z-index: 85;
  translate: 0 -50%;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.rail__btn {
  font-size: 19px;
}

@media (max-width: 1100px) {
  .rail {
    display: none;
  }
}
</style>
