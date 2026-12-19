<script setup lang="ts">
interface Props {
  width?: string
  height?: string
}

withDefaults(defineProps<Props>(), { width: '100%', height: '16px' })
</script>

<template>
  <span class="skeleton" :style="{ width, height }" />
</template>

<style scoped>
.skeleton {
  display: block;
  border-radius: var(--radius);
  background: linear-gradient(90deg, #eeeeee 25%, #f7f7f7 50%, #eeeeee 75%);
  background-size: 200% 100%;
  animation: shimmer 1.2s infinite;
}
@keyframes shimmer { to { background-position: -200% 0; } }
</style>
