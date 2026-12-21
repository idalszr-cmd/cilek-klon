<script setup lang="ts">
import type { Product } from '~/types'

useSeoMeta({
  title: 'Favorilerim | Çilek Klon',
  description: 'Favorilerinize eklediğiniz ürünler.',
  robots: 'noindex',
})

const favorites = useFavoritesStore()
const catalog = useCatalogStore()

const products = ref<Product[]>([])
const loading = ref(true)
const failed = ref(false)

// Favori kimliklerine karşılık gelen ürünleri API'den getirir
const load = async (showSpinner = true) => {
  if (showSpinner) loading.value = true
  failed.value = false
  try {
    const list = await Promise.all(favorites.ids.map((id) => catalog.fetchProduct(id).catch(() => null)))
    products.value = list.filter((p): p is Product => p !== null)
  } catch {
    failed.value = true
  } finally {
    loading.value = false
  }
}

onMounted(() => load())

// Favoriler giriş sonrası Firestore'dan gelince ya da bir ürün çıkarılınca liste yenilenir
watch(
  () => [...favorites.ids].sort().join(','),
  () => load(false),
)
</script>

<template>
  <div>
    <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Favorilerim' }]" />
    <h1 class="title">Favorilerim</h1>

    <div v-if="loading" class="state"><BaseSpinner /></div>

    <div v-else-if="failed" class="state">
      <p>Favoriler yüklenemedi.</p>
      <BaseButton variant="outline" @click="load()">Tekrar Dene</BaseButton>
    </div>

    <div v-else-if="products.length === 0" class="state">
      <p>Henüz favori ürününüz yok. Beğendiğiniz ürünlerde kalp simgesine dokunun.</p>
      <BaseButton variant="dark" @click="navigateTo('/')">Alışverişe başla</BaseButton>
    </div>

    <div v-else class="grid">
      <ProductCard v-for="p in products" :key="p.id" :product="p" />
    </div>
  </div>
</template>

<style scoped>
.title { margin: 16px 0 24px; }
.state { display: grid; gap: 12px; justify-items: start; padding: 24px 0; color: var(--color-muted); }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 24px 16px; }

@media (max-width: 768px) {
  .grid { grid-template-columns: repeat(2, 1fr); gap: 20px 8px; }
}
</style>
