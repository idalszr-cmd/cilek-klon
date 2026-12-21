<script setup lang="ts">
import type { ProductQuery } from '~/types'

const PAGE_SIZE = 8

const route = useRoute()
const catalog = useCatalogStore()

const q = computed(() => firstString(route.query.q).trim())
const current = computed(() => ({
  sort: firstString(route.query.sort),
  page: firstString(route.query.page),
}))

useSeoMeta({
  title: () => (q.value ? `"${q.value}" araması | Çilek Klon` : 'Arama | Çilek Klon'),
  description: 'Çilek Klon ürünlerinde arama yapın.',
  ogTitle: () => (q.value ? `"${q.value}" araması | Çilek Klon` : 'Arama | Çilek Klon'),
})

const query = computed<ProductQuery>(() => ({
  q: q.value,
  sort: toSort(current.value.sort),
  page: toNumber(current.value.page) ?? 1,
  limit: PAGE_SIZE,
}))

const { data, status, error, refresh } = await useAsyncData(
  'search-results',
  async () => (q.value ? await catalog.searchProducts(query.value) : null),
  { watch: [query] },
)

const { data: suggestions } = await useAsyncData('search-suggestions', () =>
  catalog.fetchSuggestions().catch(() => [] as string[]),
)

const products = computed(() => data.value?.data ?? [])
const pagination = computed(() => data.value?.pagination)

const term = ref(q.value)
watch(q, (value) => {
  term.value = value
})

const search = (value: string) => navigateTo({ path: '/arama', query: { q: value } })

const go = (patch: Partial<Record<keyof typeof current.value, string>>) => {
  const next = { ...current.value, ...patch }
  const params: Record<string, string> = { q: q.value }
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
    <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Arama' }]" />
    <h1 class="title">{{ q ? `"${q}" için sonuçlar` : 'Ürün ara' }}</h1>

    <div class="search"><SearchBar v-model="term" @submit="search" /></div>

    <div v-if="(suggestions ?? []).length > 0" class="chips">
      <span class="chips__label">Popüler aramalar:</span>
      <button v-for="s in (suggestions ?? []).slice(0, 8)" :key="s" type="button" class="chips__btn" @click="search(s)">
        <BaseTag>{{ s }}</BaseTag>
      </button>
    </div>

    <p v-if="!q" class="state">Aramak için bir kelime yazın.</p>

    <div v-else-if="status === 'pending'" class="grid">
      <div v-for="n in PAGE_SIZE" :key="n" class="skeleton-card">
        <BaseSkeleton height="220px" />
        <BaseSkeleton />
        <BaseSkeleton width="60%" />
      </div>
    </div>

    <div v-else-if="error" class="state">
      <p>Arama yapılamadı. API çalışıyor mu?</p>
      <BaseButton variant="outline" @click="refresh()">Tekrar Dene</BaseButton>
    </div>

    <div v-else-if="products.length === 0" class="state">
      <p>"{{ q }}" için ürün bulunamadı. Başka bir kelime deneyin.</p>
    </div>

    <template v-else>
      <div class="toolbar">
        <p class="toolbar__count">{{ pagination?.total ?? 0 }} ürün bulundu</p>
        <div class="toolbar__sort">
          <SortSelect :model-value="current.sort" @update:model-value="setSort" />
        </div>
      </div>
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
.title { margin: 16px 0; font-size: 28px; }
.search { max-width: 560px; }
.chips { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin: 16px 0 24px; }
.chips__btn { padding: 0; border: none; background: transparent; cursor: pointer; }
.chips__label { font-size: 14px; color: var(--color-muted); }
.toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
.toolbar__count { margin: 0; color: var(--color-muted); }
.toolbar__sort { width: 220px; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 24px 16px; }
.skeleton-card { display: grid; gap: 8px; }
.state { display: grid; gap: 12px; justify-items: start; padding: 32px 0; color: var(--color-muted); }
.pagination { margin-top: 32px; }

@media (max-width: 768px) {
  .grid { grid-template-columns: repeat(2, 1fr); gap: 20px 8px; }
}
</style>
