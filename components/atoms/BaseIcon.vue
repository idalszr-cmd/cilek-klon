<script setup lang="ts">
export type IconName = 'close' | 'search' | 'menu' | 'chevron-down' | 'heart' | 'user' | 'cart'

interface Props {
  name: IconName
  size?: number
}

const props = withDefaults(defineProps<Props>(), { size: 20 })

const shapes: Record<IconName, string> = {
  close: '<path d="M6 6l12 12M18 6L6 18" />',
  search: '<circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" />',
  menu: '<path d="M4 6h16M4 12h16M4 18h16" />',
  'chevron-down': '<path d="M6 9l6 6 6-6" />',
  heart: '<path d="M12 21s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z" />',
  user: '<circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" />',
  cart: '<path d="M3 4h2l2.5 11h10l2-8H6" /><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" />',
}

const shape = computed(() => shapes[props.name])
</script>

<template>
  <svg
    :width="size"
    :height="size"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    v-html="shape"
  />
</template>
