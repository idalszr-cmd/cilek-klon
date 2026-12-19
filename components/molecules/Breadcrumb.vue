<script setup lang="ts">
interface Crumb {
  label: string
  to?: string
}

interface Props {
  items: Crumb[]
}

defineProps<Props>()
</script>

<template>
  <nav class="breadcrumb" aria-label="Sayfa yolu">
    <template v-for="(item, i) in items" :key="item.label">
      <NuxtLink v-if="item.to" :to="item.to" class="breadcrumb__link">{{ item.label }}</NuxtLink>
      <span v-else class="breadcrumb__current">{{ item.label }}</span>
      <span v-if="i < items.length - 1" class="breadcrumb__sep">/</span>
    </template>
  </nav>
</template>

<style scoped>
.breadcrumb { display: flex; flex-wrap: wrap; gap: 8px; font-size: 14px; }
.breadcrumb__link { color: var(--color-muted); }
.breadcrumb__link:hover { color: var(--color-primary); }
.breadcrumb__sep { color: var(--color-border); }
.breadcrumb__current { font-weight: 600; }
</style>
