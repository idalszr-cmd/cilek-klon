<template>
  <div style="padding: 24px; display: grid; gap: 12px; max-width: 460px">
    <template v-if="auth.isLoggedIn">
      <p>Giriş: {{ auth.user?.email }}</p>
      <BaseButton variant="outline" @click="auth.logout()">Çıkış Yap</BaseButton>
    </template>
    <template v-else>
      <p>Misafir (sepet sadece bu sayfada kalır)</p>
      <BaseInput v-model="email" type="email" placeholder="E-posta" />
      <BaseInput v-model="password" type="password" placeholder="Şifre" />
      <BaseButton :loading="auth.loading" @click="auth.login(email, password)">Giriş Yap</BaseButton>
      <p v-if="auth.error" style="color: var(--color-danger)">{{ auth.error }}</p>
    </template>

    <BaseDivider />
    <p><b>Sepet:</b> {{ cart.count }} adet, toplam {{ cart.total }} TL | <b>Favori:</b> {{ favorites.count }}</p>
    <BaseSpinner v-if="loading" />
    <p v-if="loadError" style="color: var(--color-danger)">{{ loadError }}</p>
    <div v-for="p in products" :key="p.id" style="display: flex; gap: 8px; align-items: center">
      <span style="flex: 1">{{ p.name }} - {{ p.price }} TL</span>
      <BaseButton size="sm" @click="cart.add(p)">Sepete</BaseButton>
      <BaseButton size="sm" variant="outline" @click="favorites.toggle(p.id)">
        {{ favorites.has(p.id) ? '♥' : '♡' }}
      </BaseButton>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Product } from '~/types'

const auth = useAuthStore()
const cart = useCartStore()
const favorites = useFavoritesStore()
const catalog = useCatalogStore()

const email = ref('')
const password = ref('')
const products = ref<Product[]>([])
const loading = ref(true)
const loadError = ref('')

onMounted(async () => {
  try {
    const res = await catalog.fetchProducts({ limit: 5, sort: 'rating' })
    products.value = res.data
  } catch {
    loadError.value = 'Ürünler yüklenemedi. API çalışıyor mu?'
  } finally {
    loading.value = false
  }
})
</script>
