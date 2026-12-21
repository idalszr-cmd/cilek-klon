<script setup lang="ts">
useSeoMeta({
  title: 'İade ve Değişim | Çilek Klon',
  description: 'İade ve değişim koşulları, hasarlı ürün bildirimi.',
  ogTitle: 'İade ve Değişim | Çilek Klon',
  ogDescription: 'İade ve değişim koşulları.',
})
</script>

<template>
  <div class="page">
    <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'İade ve Değişim' }]" />
    <h1 class="page__title">İade ve Değişim</h1>
    <InfoBlock v-for="s in RETURNS_SECTIONS" :key="s.heading" :heading="s.heading" :paragraphs="s.paragraphs" />
  </div>
</template>

<style scoped>
.page { max-width: 760px; margin: 0 auto; }
.page__title { margin: 16px 0 24px; font-size: 32px; }
</style>
