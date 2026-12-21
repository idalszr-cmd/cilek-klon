<script setup lang="ts">
useSeoMeta({
  title: 'Kullanım Koşulları | Çilek Klon',
  description: 'Siteyi kullanırken geçerli olan koşullar.',
  ogTitle: 'Kullanım Koşulları | Çilek Klon',
  ogDescription: 'Site kullanım koşulları.',
})
</script>

<template>
  <div class="page">
    <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Kullanım Koşulları' }]" />
    <h1 class="page__title">Kullanım Koşulları</h1>
    <InfoBlock v-for="s in TERMS_SECTIONS" :key="s.heading" :heading="s.heading" :paragraphs="s.paragraphs" />
  </div>
</template>

<style scoped>
.page { max-width: 760px; margin: 0 auto; }
.page__title { margin: 16px 0 24px; font-size: 32px; }
</style>
