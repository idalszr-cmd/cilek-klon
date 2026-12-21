<script setup lang="ts">
useSeoMeta({
  title: 'Sıkça Sorulan Sorular | Çilek Klon',
  description: 'Teslimat, kurulum, ödeme ve iade hakkında sık sorulan sorular.',
  ogTitle: 'Sıkça Sorulan Sorular | Çilek Klon',
  ogDescription: 'Teslimat, ödeme ve iade soruları.',
})
</script>

<template>
  <div class="page">
    <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'SSS' }]" />
    <h1 class="page__title">Sıkça Sorulan Sorular</h1>
    <AccordionItem v-for="f in FAQ_ITEMS" :key="f.question" :question="f.question" :answer="f.answer" />
  </div>
</template>

<style scoped>
.page { max-width: 760px; margin: 0 auto; }
.page__title { margin: 16px 0 24px; font-size: 32px; }
</style>
