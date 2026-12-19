<script setup lang="ts">
const model = defineModel<string>({ default: '' })

const options = [
  { value: 'price-asc', label: 'Fiyat: Artan' },
  { value: 'price-desc', label: 'Fiyat: Azalan' },
  { value: 'rating', label: 'En Çok Beğenilen' },
  { value: 'newest', label: 'En Yeni' },
]
</script>

<template>
  <BaseSelect v-model="model" placeholder="Sırala" :options="options" />
</template>
