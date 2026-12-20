<script setup lang="ts">
interface Props {
  name: string
  to: string
  image: string
}

defineProps<Props>()
</script>

<template>
  <NuxtLink :to="to" class="tile">
    <BaseImage :src="image" :alt="name" ratio="4 / 3" />
    <span class="tile__name">{{ name }}</span>
  </NuxtLink>
</template>

<style scoped>
.tile { display: grid; gap: 8px; text-align: center; }
.tile:hover .tile__name { color: var(--color-primary); }
.tile__name { font-weight: 600; }
</style>
