<script setup lang="ts">
useSeoMeta({
  title: 'Çilek Klon | Ana Sayfa',
  description: 'Çocuk ve bebek odası mobilyalarında en çok beğenilen ürünler.',
})

const { data, error } = await useProducts('home-products', { limit: 8, sort: 'rating' })
</script>

<template>
  <section>
    <h1>En Çok Beğenilenler</h1>
    <p v-if="error" style="color: var(--color-danger)">Ürünler yüklenemedi. API çalışıyor mu?</p>
    <div v-else class="grid">
      <ProductCard v-for="p in data?.data ?? []" :key="p.id" :product="p" />
    </div>
  </section>
</template>

<style scoped>
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 16px; }
</style>
