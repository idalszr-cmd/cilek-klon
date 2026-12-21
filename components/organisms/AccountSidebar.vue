<script setup lang="ts">
const auth = useAuthStore()
const toast = useToast()

const links = [
  { label: 'Profilim', to: '/hesap' },
  { label: 'Siparişlerim', to: '/hesap/siparisler' },
  { label: 'Adreslerim', to: '/hesap/adresler' },
  { label: 'Favorilerim', to: '/favoriler' },
  { label: 'Yorumlarım', to: '/hesap/yorumlar' },
]

const logout = async () => {
  const ok = await auth.logout()
  if (ok) {
    toast.info('Çıkış yapıldı.')
    await navigateTo('/')
  }
}
</script>

<template>
  <aside class="side">
    <p class="side__hello">Merhaba, {{ auth.user?.displayName || 'misafir' }}</p>
    <nav class="side__nav" aria-label="Hesap menüsü">
      <NuxtLink v-for="l in links" :key="l.to" :to="l.to" class="side__link" exact-active-class="side__link--active">
        {{ l.label }}
      </NuxtLink>
      <button type="button" class="side__link side__logout" @click="logout">Çıkış yap</button>
    </nav>
  </aside>
</template>

<style scoped>
.side { border: 1px solid var(--color-border); }
.side__hello { margin: 0; padding: 16px; font-weight: 600; background: var(--color-bg-soft); }
.side__nav { display: grid; }
.side__link {
  padding: 12px 16px; border: none; border-top: 1px solid var(--color-border); background: #fff;
  text-align: left; font: inherit; cursor: pointer;
}
.side__link:hover { color: var(--color-primary); }
.side__link--active { font-weight: 700; border-left: 3px solid var(--color-primary); }
.side__logout { color: var(--color-muted); }

@media (max-width: 768px) {
  .side__nav { grid-template-columns: repeat(2, 1fr); }
}
</style>
