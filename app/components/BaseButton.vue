<template>
  <button
    :class="[
      'px-6 py-3 rounded-lg font-semibold transition-colors duration-200 shadow-md',
      primary
        ? 'bg-blue-500 text-white hover:bg-blue-600'
        : 'bg-white text-blue-500 border border-blue-400 hover:bg-blue-50',
      'focus:outline-none focus:ring-2 focus:ring-blue-300 focus:ring-offset-2'
    ]"
  >
    <slot />
  </button>
</template>

<script setup lang="ts">
interface Props {
  primary?: boolean
}

defineProps<Props>()
</script>
