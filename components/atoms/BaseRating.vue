<script setup lang="ts">
interface Props {
  value: number
  count?: number
}

const props = withDefaults(defineProps<Props>(), { count: 0 })

const filled = computed(() => Math.round(props.value))
</script>

<template>
  <span class="rating">
    <span class="rating__stars">
      <span v-for="n in 5" :key="n" :class="{ 'rating__star--on': n <= filled }">★</span>
    </span>
    <span v-if="count > 0" class="rating__count">({{ count }})</span>
  </span>
</template>

<style scoped>
.rating { display: inline-flex; align-items: center; gap: 6px; font-size: 14px; }
.rating__stars { color: var(--color-border); letter-spacing: 1px; }
.rating__star--on { color: #f5a623; }
.rating__count { color: var(--color-muted); }
</style>
