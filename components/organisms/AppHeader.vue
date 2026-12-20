<script setup lang="ts">
const cart = useCartStore()
const ui = useUiStore()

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
        <svg width="34" height="34" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 22C6.5 18.5 4 13 5 8c2.5-1.2 4.5-1.2 7 0 2.5-1.2 4.5-1.2 7 0 1 5-1.5 10.5-7 14z" fill="#fff" />
          <path d="M12 7C10.5 3.5 7.5 3 6 4c2 .3 3 1.3 3.2 3M12 7c1.5-3.5 4.5-4 6-3-2 .3-3 1.3-3.2 3" fill="#3e9b4f" />
        </svg>
        <span>Çilek Klon</span>
      </NuxtLink>

      <div class="header__icons">
        <button type="button" class="header__btn" aria-label="Ara" @click="searchOpen = !searchOpen">
          <BaseIcon name="search" :size="28" />
        </button>
        <button type="button" class="header__btn" aria-label="Menüyü aç" @click="ui.openDrawer('mobile-menu')">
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
.header__bar { max-width: 1200px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; padding: 12px 20px; }
.header__logo { display: flex; align-items: center; gap: 8px; font-size: 20px; font-weight: 700; letter-spacing: 0.06em; }
.header__icons { display: flex; align-items: center; gap: 20px; }
.header__btn { position: relative; border: none; background: transparent; color: #fff; cursor: pointer; padding: 0; display: flex; }
.header__count {
  position: absolute; top: -8px; right: -10px; min-width: 20px; height: 20px; padding: 0 5px;
  border-radius: 999px; background: var(--color-success); color: #fff; font-size: 12px; font-weight: 700;
  display: flex; align-items: center; justify-content: center;
}
.header__search { background: #fff; padding: 12px 20px; }
.header__search > * { max-width: 1200px; margin: 0 auto; }
</style>
