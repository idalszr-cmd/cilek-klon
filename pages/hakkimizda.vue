<script setup lang="ts">
useSeoMeta({
  title: 'Hakkımızda | Çilek Klon',
  description: 'Çilek Klon, eğitim amaçlı hazırlanmış bir e-ticaret ön yüz projesidir.',
  ogTitle: 'Hakkımızda | Çilek Klon',
  ogDescription: 'Çilek Klon projesi hakkında bilgi.',
})
</script>

<template>
  <div class="page">
    <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Hakkımızda' }]" />
    <h1 class="page__title">Hakkımızda</h1>
    <InfoBlock v-for="s in ABOUT_SECTIONS" :key="s.heading" :heading="s.heading" :paragraphs="s.paragraphs" />
  </div>
</template>

<style scoped>
.page { max-width: 760px; margin: 0 auto; }
.page__title { margin: 16px 0 24px; font-size: 32px; }
</style>
