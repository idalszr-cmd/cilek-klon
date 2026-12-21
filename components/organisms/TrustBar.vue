<script setup lang="ts">
const items = [
  { title: '5 Yıl Garanti', text: 'Tüm mobilyalarda üretim hatalarına karşı' },
  { title: '2 Haftada Teslimat', text: 'Ücretsiz kurulum ve teslimat' },
  { title: 'Kolay İade', text: 'Teslimattan sonra 14 gün içinde' },
  { title: 'Mağazadan Teslim', text: 'Size en yakın mağazadan alın' },
]
</script>

<template>
  <section class="trust" aria-label="Avantajlar">
    <div v-for="i in items" :key="i.title" class="trust__item">
      <strong class="trust__title">{{ i.title }}</strong>
      <span class="trust__text">{{ i.text }}</span>
    </div>
  </section>
</template>

<style scoped>
.trust { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 16px; padding: 24px 0; border-bottom: 1px solid var(--color-border); }
.trust__item { display: grid; gap: 4px; text-align: center; }
.trust__title { font-size: 16px; letter-spacing: 0.04em; }
.trust__text { font-size: 14px; color: var(--color-muted); }
</style>
