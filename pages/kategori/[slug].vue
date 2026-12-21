<script setup lang="ts">
import type { ProductFilters, ProductQuery } from '~/types'

const PAGE_SIZE = 6

const route = useRoute()
const ui = useUiStore()
const catalog = useCatalogStore()
const slug = computed(() => String(route.params.slug))

const categories = await catalog.fetchCategories()
const found = categories.find((c) => c.slug === slug.value)
if (!found) {
  throw createError({ statusCode: 404, statusMessage: 'Kategori bulunamadı', fatal: true })
}
const category = found

useSeoMeta({
  title: `${category.name} | Çilek Klon`,
  description: `${category.name} kategorisindeki ürünleri inceleyin, filtreleyin ve sepetinize ekleyin.`,
  ogTitle: `${category.name} | Çilek Klon`,
})

const current = computed(() => ({
  brand: firstString(route.query.brand),
  minPrice: firstString(route.query.minPrice),
  maxPrice: firstString(route.query.maxPrice),
  sort: firstString(route.query.sort),
  page: firstString(route.query.page),
}))

const filters = computed<ProductFilters>(() => ({
  brand: current.value.brand,
  minPrice: current.value.minPrice,
  maxPrice: current.value.maxPrice,
}))

const query = computed<ProductQuery>(() => ({
  category: slug.value,
  brand: current.value.brand || undefined,
  minPrice: toNumber(current.value.minPrice),
  maxPrice: toNumber(current.value.maxPrice),
  sort: toSort(current.value.sort),
  page: toNumber(current.value.page) ?? 1,
  limit: PAGE_SIZE,
}))

const { data, status, error, refresh } = await useProducts(`category-${slug.value}`, query)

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

const digits = (value: string) => value.replace(/\D/g, '')

const applyFilters = (f: ProductFilters) => {
  go({ brand: f.brand, minPrice: digits(f.minPrice), maxPrice: digits(f.maxPrice), page: '' })
}
const resetFilters = () => go({ brand: '', minPrice: '', maxPrice: '', page: '' })
const setSort = (sort: string) => go({ sort, page: '' })
const setPage = (page: number) => {
  go({ page: String(page) })
  if (import.meta.client) window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <div class="category">
    <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: category.name }]" />
    <h1>{{ category.name }}</h1>

    <div class="category__layout">
      <div class="category__desktop-filters">
        <FilterSidebar :filters="filters" @apply="applyFilters" @reset="resetFilters" />
      </div>

      <section>
        <div class="category__toolbar">
          <p class="category__count">{{ pagination?.total ?? 0 }} ürün</p>
          <BaseButton class="category__filter-btn" variant="outline" size="sm" @click="ui.openDrawer('filters')">
            Filtrele
          </BaseButton>
          <div class="category__sort">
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
          <p>Bu filtrelere uygun ürün bulunamadı.</p>
          <BaseButton variant="outline" @click="resetFilters">Filtreleri Temizle</BaseButton>
        </div>

        <template v-else>
          <div class="grid">
            <ProductCard v-for="p in products" :key="p.id" :product="p" />
          </div>
          <div class="category__pagination">
            <Pagination
              :page="pagination?.page ?? 1"
              :total-pages="pagination?.totalPages ?? 1"
              @change="setPage"
            />
          </div>
        </template>
      </section>
    </div>

    <FilterDrawer :filters="filters" @apply="applyFilters" @reset="resetFilters" />
  </div>
</template>

<style scoped>
.category__layout { display: grid; grid-template-columns: 240px 1fr; gap: 24px; margin-top: 16px; }
.category__toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.category__count { margin: 0; color: var(--color-muted); }
.category__sort { width: 200px; }
.category__filter-btn { display: none; }
.category__pagination { margin-top: 24px; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; }
.skeleton-card { display: grid; gap: 8px; }
.state { display: grid; gap: 12px; justify-items: start; padding: 32px 0; }

@media (max-width: 768px) {
  .category__layout { grid-template-columns: 1fr; }
  .category__desktop-filters { display: none; }
  .category__filter-btn { display: inline-block; }
}
</style>
