<template>
  <svg
    xmlns="http://www.w3.org/2000/svg"
    class="h-4 w-4 shrink-0"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
    stroke-width="1.8"
    aria-hidden="true"
  >
    <template v-if="iconType === 'available'">
      <circle cx="12" cy="12" r="9" />
      <path stroke-linecap="round" stroke-linejoin="round" d="m8.25 12.75 2.25 2.25 5.25-5.25" />
    </template>
    <template v-else-if="iconType === 'sold-out'">
      <circle cx="12" cy="12" r="9" />
      <path stroke-linecap="round" stroke-linejoin="round" d="m9 9 6 6m0-6-6 6" />
    </template>
    <template v-else-if="iconType === 'hidden'">
      <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12s3.5-6 9.75-6 9.75 6 9.75 6-3.5 6-9.75 6-9.75-6-9.75-6Z" />
      <circle cx="12" cy="12" r="2.25" />
      <path stroke-linecap="round" d="m3 3 18 18" />
    </template>
    <template v-else>
      <circle cx="12" cy="12" r="9" />
      <path stroke-linecap="round" stroke-linejoin="round" d="M9.75 9a2.25 2.25 0 1 1 3.75 1.677c-.83.72-1.5 1.073-1.5 2.323m.008 3h-.008" />
    </template>
  </svg>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  state: { type: String, default: '' }
})

const iconType = computed(() => {
  const state = props.state.trim().toLowerCase()
  if (state.startsWith('disponible')) return 'available'
  if (state.startsWith('agotado')) return 'sold-out'
  if (state.startsWith('no visible')) return 'hidden'
  return 'unknown'
})
</script>
