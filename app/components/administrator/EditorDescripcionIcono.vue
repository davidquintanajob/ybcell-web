<template>
  <NodeViewWrapper
    as="span"
    class="inline-flex align-text-bottom"
    contenteditable="false"
  >
    <svg
      v-if="icon"
      xmlns="http://www.w3.org/2000/svg"
      :aria-label="icon.label"
      class="h-5 w-5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.8"
      stroke-linecap="round"
      stroke-linejoin="round"
      role="img"
    >
      <component
        :is="shape.tag"
        v-for="(shape, index) in icon.shapes"
        :key="`${shape.tag}-${index}`"
        v-bind="shape.attrs"
      />
    </svg>
  </NodeViewWrapper>
</template>

<script setup>
import { computed } from 'vue'
import { NodeViewWrapper } from '@tiptap/vue-3'
import { getDescriptionIcon } from '~/utils/product-icons'

const props = defineProps({
  node: { type: Object, required: true }
})

const icon = computed(() => getDescriptionIcon(props.node.attrs.name))
</script>
