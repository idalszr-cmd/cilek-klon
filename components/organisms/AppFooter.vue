<script setup lang="ts">
const groups = [
  {
    title: 'Kurumsal',
    links: [
      { label: 'Hakkımızda', to: '/hakkimizda' },
      { label: 'İletişim', to: '/iletisim' },
    ],
  },
  {
    title: 'Yardım',
    links: [
      { label: 'Sıkça Sorulan Sorular', to: '/sss' },
      { label: 'İade ve Değişim', to: '/iade-ve-degisim' },
    ],
  },
  {
    title: 'Yasal',
    links: [
      { label: 'Gizlilik Politikası', to: '/gizlilik-politikasi' },
      { label: 'Kullanım Koşulları', to: '/kullanim-kosullari' },
    ],
  },
]
</script>

<template>
  <footer class="footer">
    <div class="footer__inner">
      <div v-for="g in groups" :key="g.title" class="footer__group">
        <h3 class="footer__title">{{ g.title }}</h3>
        <NuxtLink v-for="l in g.links" :key="l.to" :to="l.to" class="footer__link">{{ l.label }}</NuxtLink>
      </div>
    </div>
    <p class="footer__note">Bu site eğitim amaçlı bir ödev projesidir, gerçek bir mağaza değildir.</p>
  </footer>
</template>

<style scoped>
.footer { background: var(--color-bg-soft); margin-top: 48px; padding: 32px 16px; }
.footer__inner { max-width: 1200px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 24px; }
.footer__group { display: grid; gap: 8px; align-content: start; }
.footer__title { margin: 0 0 4px; font-size: 16px; }
.footer__link { color: var(--color-muted); font-size: 14px; }
.footer__link:hover { color: var(--color-primary); }
.footer__note { max-width: 1200px; margin: 24px auto 0; font-size: 13px; color: var(--color-muted); }
</style>
