<template>
  <div style="padding: 24px; display: grid; gap: 16px; max-width: 360px">
    <div style="display: flex; gap: 12px">
      <BaseIcon name="search" />
      <BaseIcon name="heart" />
      <BaseIcon name="user" />
      <BaseIcon name="cart" />
      <BaseIcon name="menu" />
      <BaseIcon name="chevron-down" />
      <BaseIcon name="close" />
    </div>
    <BaseCheckbox v-model="checked">Şartları kabul ediyorum ({{ checked }})</BaseCheckbox>
    <div><BaseTag removable @remove="removed = true">{{ removed ? 'Kaldırıldı' : 'Ceviz' }}</BaseTag></div>
    <BaseSpinner />
    <BaseSelect v-model="sort" placeholder="Sırala" :options="sortOptions" />
  </div>
</template>

<script setup lang="ts">
const checked = ref(false)
const removed = ref(false)
const sort = ref('')
const sortOptions = [
  { value: 'price-asc', label: 'Fiyat: Artan' },
  { value: 'price-desc', label: 'Fiyat: Azalan' },
]
</script>
