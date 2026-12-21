<script setup lang="ts">
import type { ProductQuery } from '~/types'

const PAGE_SIZE = 8

const route = useRoute()
const catalog = useCatalogStore()
const slug = computed(() => String(route.params.slug))

const { data: campaign } = await useAsyncData(`campaign-${slug.value}`, () => catalog.fetchCampaign(slug.value))
if (!campaign.value) {
  throw createError({ statusCode: 404, statusMessage: 'Kampanya bulunamadı', fatal: true })
}
const info = campaign.value

useSeoMeta({
  title: `${info.title} | Çilek Klon`,
  description: `${info.title}: seçili ürünlerde %${info.discountPercent} indirim. Kampanyalı ürünleri inceleyin.`,
  ogTitle: `${info.title} | Çilek Klon`,
  ogDescription: `Seçili ürünlerde %${info.discountPercent} indirim.`,
})

const current = computed(() => ({
  sort: firstString(route.query.sort),
  page: firstString(route.query.page),
}))

const query = computed<ProductQuery>(() => ({
  campaign: slug.value,
  sort: toSort(current.value.sort),
  page: toNumber(current.value.page) ?? 1,
  limit: PAGE_SIZE,
}))

const { data, status, error, refresh } = await useProducts(`campaign-products-${slug.value}`, query)

const products = computed(() => data.value?.data ?? [])
const pagination = computed(() => data.value?.pagination)

const go = (patch: Partial<Record<keyof typeof current.value, string>>) => {
  const next = { ...current.value, ...patch }
  const params: Record<string, string> = {}
  for (const [key, value] of Object.entries(next)) {
    if (value) params[key] = value
  }
  navigateTo({ query: params })
}

const setSort = (sort: string) => go({ sort, page: '' })
const setPage = (page: number) => {
  go({ page: String(page) })
  if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div>
    <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: info.title }]" />

    <header class="head">
      <DiscountBadge :percent="info.discountPercent" />
      <h1 class="head__title">{{ info.title }}</h1>
    </header>

    <div class="toolbar">
      <p class="toolbar__count">{{ pagination?.total ?? 0 }} ürün</p>
      <div class="toolbar__sort">
        <SortSelect :model-value="current.sort" @update:model-value="setSort" />
      </div>
    </div>

    <div v-if="status === 'pending'" class="grid">
      <div v-for="n in PAGE_SIZE" :key="n" class="skeleton-card">
        <BaseSkeleton height="220px" />
        <BaseSkeleton />
        <BaseSkeleton width="60%" />
      </div>
    </div>

    <div v-else-if="error" class="state">
      <p>Ürünler yüklenemedi. API çalışıyor mu?</p>
      <BaseButton variant="outline" @click="refresh()">Tekrar Dene</BaseButton>
    </div>

    <div v-else-if="products.length === 0" class="state">
      <p>Bu kampanyada şu an ürün yok.</p>
    </div>

    <template v-else>
      <div class="grid">
        <ProductCard v-for="p in products" :key="p.id" :product="p" />
      </div>
      <div class="pagination">
        <Pagination :page="pagination?.page ?? 1" :total-pages="pagination?.totalPages ?? 1" @change="setPage" />
      </div>
    </template>
  </div>
</template>

<style scoped>
.head { display: flex; flex-direction: column; align-items: center; gap: 12px; margin: 24px 0; }
.head__title { margin: 0; font-size: 32px; text-align: center; }
.toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.toolbar__count { margin: 0; color: var(--color-muted); }
.toolbar__sort { width: 220px; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 24px 16px; }
.skeleton-card { display: grid; gap: 8px; }
.state { display: grid; gap: 12px; justify-items: start; padding: 32px 0; }
.pagination { margin-top: 32px; }

@media (max-width: 768px) {
  .head__title { font-size: 26px; }
  .grid { grid-template-columns: repeat(2, 1fr); gap: 20px 8px; }
}
</style>
