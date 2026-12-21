<script setup lang="ts">
useSeoMeta({
  title: 'Gizlilik Politikası | Çilek Klon',
  description: 'Hangi bilgilerin toplandığı ve nasıl kullanıldığı.',
  ogTitle: 'Gizlilik Politikası | Çilek Klon',
  ogDescription: 'Kişisel verilerin kullanımı hakkında bilgi.',
})
</script>

<template>
  <div class="page">
    <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Gizlilik Politikası' }]" />
    <h1 class="page__title">Gizlilik Politikası</h1>
    <InfoBlock v-for="s in PRIVACY_SECTIONS" :key="s.heading" :heading="s.heading" :paragraphs="s.paragraphs" />
  </div>
</template>

<style scoped>
.page { max-width: 760px; margin: 0 auto; }
.page__title { margin: 16px 0 24px; font-size: 32px; }
</style>
