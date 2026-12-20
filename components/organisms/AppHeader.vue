<script setup lang="ts">
const auth = useAuthStore()
const cart = useCartStore()
const favorites = useFavoritesStore()
const ui = useUiStore()
const catalog = useCatalogStore()

const query = ref('')
const { data: categories } = await useAsyncData('header-categories', () => catalog.fetchCategories())

const onSearch = (q: string) => {
  navigateTo({ path: '/arama', query: { q } })
}
</script>

<template>
  <header class="header">
    <div class="header__top">
      <button type="button" class="header__menu" aria-label="Menüyü aç" @click="ui.openDrawer('mobile-menu')">
        <BaseIcon name="menu" :size="24" />
      </button>

      <NuxtLink to="/" class="header__brand">Çilek Klon</NuxtLink>

      <div class="header__search">
        <SearchBar v-model="query" @submit="onSearch" />
      </div>

      <nav class="header__actions" aria-label="Hesap ve sepet">
        <NuxtLink :to="auth.isLoggedIn ? '/hesap' : '/giris'" class="header__action">
          <BaseIcon name="user" />
          <span class="header__action-label">{{ auth.ready && auth.user ? auth.user.displayName || 'Hesabım' : 'Giriş Yap' }}</span>
        </NuxtLink>
        <NuxtLink to="/favoriler" class="header__action">
          <BaseIcon name="heart" />
          <span v-if="favorites.count > 0" class="header__count">{{ favorites.count }}</span>
        </NuxtLink>
        <NuxtLink to="/sepet" class="header__action" @click.prevent="ui.openDrawer('mini-cart')">
          <BaseIcon name="cart" />
          <span v-if="cart.count > 0" class="header__count">{{ cart.count }}</span>
        </NuxtLink>
      </nav>
    </div>

    <nav class="header__categories" aria-label="Kategoriler">
      <NuxtLink v-for="c in categories ?? []" :key="c.id" :to="`/kategori/${c.slug}`" class="header__category">
        {{ c.name }}
      </NuxtLink>
    </nav>
  </header>
</template>

<style scoped>
.header { border-bottom: 1px solid var(--color-border); background: #fff; position: sticky; top: 0; z-index: 50; }
.header__top { max-width: 1200px; margin: 0 auto; display: flex; align-items: center; gap: 16px; padding: 12px 16px; }
.header__brand { font-size: 22px; font-weight: 800; color: var(--color-primary); white-space: nowrap; }
.header__search { flex: 1; max-width: 560px; }
.header__actions { display: flex; gap: 16px; margin-left: auto; }
.header__action { position: relative; display: flex; align-items: center; gap: 6px; font-size: 14px; }
.header__action:hover { color: var(--color-primary); }
.header__count {
  position: absolute; top: -8px; right: -10px; min-width: 18px; height: 18px; padding: 0 4px;
  border-radius: 999px; background: var(--color-primary); color: #fff; font-size: 11px; font-weight: 700;
  display: flex; align-items: center; justify-content: center;
}
.header__menu { display: none; border: none; background: transparent; cursor: pointer; padding: 0; }
.header__categories { max-width: 1200px; margin: 0 auto; display: flex; gap: 20px; padding: 0 16px 10px; overflow-x: auto; }
.header__category { white-space: nowrap; font-size: 14px; font-weight: 600; }
.header__category:hover { color: var(--color-primary); }

@media (max-width: 768px) {
  .header__menu { display: block; }
  .header__categories { display: none; }
  .header__action-label { display: none; }
  .header__top { flex-wrap: wrap; }
  .header__search { order: 3; flex-basis: 100%; max-width: none; }
}
</style>
