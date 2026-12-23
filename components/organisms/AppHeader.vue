<script setup lang="ts">
const cart = useCartStore()
const auth = useAuthStore()
const ui = useUiStore()
const catalog = useCatalogStore()

await useAsyncData('menu-data', async () => {
  await Promise.all([catalog.fetchCategories(), catalog.fetchBrands()])
  return true
})

const collectionsOf = (segment: string) => catalog.brands.filter((b) => b.segment === segment)
const accessories = computed(() => catalog.categories.filter((c) => ACCESSORY_SLUGS.includes(c.slug)))
const furniture = computed(() => catalog.categories.filter((c) => !ACCESSORY_SLUGS.includes(c.slug)))

const query = ref('')
const searchOpen = ref(false)

const onSearch = (q: string) => {
  searchOpen.value = false
  navigateTo({ path: '/arama', query: { q } })
}
</script>

<template>
  <header class="header">
    <div class="header__bar">
      <NuxtLink to="/" class="header__logo" aria-label="Ana sayfa">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 22C6.5 18.5 4 13 5 8c2.5-1.2 4.5-1.2 7 0 2.5-1.2 4.5-1.2 7 0 1 5-1.5 10.5-7 14z" fill="#fff" />
          <path d="M12 7C10.5 3.5 7.5 3 6 4c2 .3 3 1.3 3.2 3M12 7c1.5-3.5 4.5-4 6-3-2 .3-3 1.3-3.2 3" fill="#3e9b4f" />
        </svg>
        <span>Çilek Klon</span>
      </NuxtLink>

      <nav class="nav" aria-label="Ana menü">
        <div v-for="segment in SEGMENTS" :key="segment" class="nav__item">
          <button type="button" class="nav__link">
            {{ segment }}
            <BaseIcon name="chevron-down" :size="14" />
          </button>
          <div class="mega">
            <p class="mega__title">Koleksiyonlar</p>
            <div class="mega__cols">
              <NuxtLink
                v-for="c in collectionsOf(segment)"
                :key="c.id"
                :to="`/koleksiyon/${c.slug}`"
                class="mega__link"
              >
                {{ c.name }}
              </NuxtLink>
              <div class="mega__group">
                <span class="mega__link" tabindex="0">Ürün Grupları <span aria-hidden="true">›</span></span>
                <div class="mega__flyout">
                  <NuxtLink v-for="c in furniture" :key="c.id" :to="`/kategori/${c.slug}`" class="mega__link">
                    {{ c.name }}
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div class="nav__item">
          <button type="button" class="nav__link">
            Aksesuarlar
            <BaseIcon name="chevron-down" :size="14" />
          </button>
          <div class="mega">
            <div class="mega__cols mega__cols--single">
              <NuxtLink v-for="c in accessories" :key="c.id" :to="`/kategori/${c.slug}`" class="mega__link">
                {{ c.name }}
              </NuxtLink>
            </div>
          </div>
        </div>

        <div class="nav__item">
          <button type="button" class="nav__link">
            Mobilyalar
            <BaseIcon name="chevron-down" :size="14" />
          </button>
          <div class="mega">
            <div class="mega__cols mega__cols--single">
              <NuxtLink v-for="c in furniture" :key="c.id" :to="`/kategori/${c.slug}`" class="mega__link">
                {{ c.name }}
              </NuxtLink>
            </div>
          </div>
        </div>

        <div class="nav__item">
          <NuxtLink to="/magaza" class="nav__link">En Yakın Mağaza</NuxtLink>
        </div>
      </nav>

      <div class="header__icons">
        <NuxtLink :to="auth.isLoggedIn ? '/hesap' : '/giris'" class="header__btn header__user" aria-label="Hesabım">
          <BaseIcon name="user" :size="28" />
        </NuxtLink>
        <button type="button" class="header__btn" aria-label="Ara" @click="searchOpen = !searchOpen">
          <BaseIcon name="search" :size="28" />
        </button>
        <button type="button" class="header__btn header__hamburger" aria-label="Menüyü aç" @click="ui.openDrawer('mobile-menu')">
          <BaseIcon name="menu" :size="28" />
        </button>
        <button type="button" class="header__btn header__cart" aria-label="Sepeti aç" @click="ui.openDrawer('mini-cart')">
          <BaseIcon name="cart" :size="28" />
          <span v-if="cart.count > 0" class="header__count">{{ cart.count }}</span>
        </button>
      </div>
    </div>

    <div v-if="searchOpen" class="header__search">
      <SearchBar v-model="query" @submit="onSearch" />
    </div>
  </header>
</template>

<style scoped>
.header { position: sticky; top: 0; z-index: 50; background: var(--color-primary); color: #fff; }
.header__bar { max-width: 1400px; margin: 0 auto; display: flex; align-items: stretch; gap: 24px; padding: 0 20px; min-height: 72px; }
.header__logo, .header__icons { align-self: center; }
.header__logo { white-space: nowrap; display: flex; align-items: center; gap: 8px; font-size: 20px; font-weight: 700; letter-spacing: 0.06em; }
.header__logo svg { width: 44px; height: 44px; }
.header__icons { margin-left: auto; display: flex; align-items: center; gap: 20px; }
.header__btn { position: relative; display: flex; border: none; background: transparent; color: #fff; cursor: pointer; padding: 0; }
.header__count {
  position: absolute; top: -8px; right: -10px; min-width: 20px; height: 20px; padding: 0 5px;
  border-radius: 999px; background: var(--color-success); color: #fff; font-size: 12px; font-weight: 700;
  display: flex; align-items: center; justify-content: center;
}
.header__search { background: #fff; padding: 12px 20px; color: var(--color-text); }
.header__search > * { max-width: 1200px; margin: 0 auto; }

.nav { display: none; flex: 1; justify-content: center; align-items: stretch; gap: 4px; }
.nav__item { position: relative; display: flex; align-items: stretch; }
.nav__link {
  display: flex; align-items: center; gap: 6px; padding: 0 16px; border: none; background: transparent;
  color: inherit; font: inherit; font-size: 17px; letter-spacing: 0.04em; cursor: pointer; white-space: nowrap;
}
.nav__item:hover > .nav__link, .nav__item:focus-within > .nav__link { background: #fff; color: var(--color-text); }

.mega {
  display: none; position: absolute; top: 100%; left: 0; z-index: 60; min-width: 340px; padding: 24px 32px 28px;
  background: #fff; color: var(--color-text); box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}
.nav__item:hover > .mega, .nav__item:focus-within > .mega { display: block; }
.mega__title { margin: 0 0 12px; padding-bottom: 12px; border-bottom: 1px solid var(--color-border); font-weight: 700; }
.mega__cols { display: grid; grid-template-columns: repeat(2, minmax(150px, 1fr)); gap: 0 32px; }
.mega__cols--single { grid-template-columns: 1fr; }
.mega__link { display: block; padding: 8px 0; font-size: 17px; cursor: pointer; }
.mega__link:hover { color: var(--color-primary); }
.mega__group { position: relative; }
.mega__flyout {
  display: none; position: absolute; left: 100%; top: -12px; min-width: 240px; padding: 16px 24px;
  background: #fff; box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}
.mega__group:hover > .mega__flyout, .mega__group:focus-within > .mega__flyout { display: block; }

@media (min-width: 992px) {
  .header__bar { min-height: 92px; }
  .nav { display: flex; }
  .header__icons { margin-left: 0; }
  .header__hamburger { display: none; }
}

/* Dar masaüstünde menü sığsın diye aralıklar küçülür */
@media (min-width: 992px) and (max-width: 1399px) {
  .header__bar { gap: 12px; }
  .header__icons { gap: 16px; }
  .nav { gap: 0; }
  .nav__link { padding: 0 clamp(5px, 0.9vw, 12px); font-size: clamp(14px, 1.25vw, 16px); letter-spacing: 0.02em; }
}

@media (min-width: 992px) and (max-width: 1099px) {
  .header__logo { font-size: 16px; }
  .header__logo svg { width: 32px; height: 32px; }
  .nav__link { padding: 0 5px; gap: 4px; font-size: 13px; }
}

@media (max-width: 991px) {
  .header__user { display: none; }
}
</style>
