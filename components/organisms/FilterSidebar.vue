<script setup lang="ts">
import type { ProductFilters } from '~/types'

interface Props {
  filters: ProductFilters
}

const props = defineProps<Props>()
const emit = defineEmits<{
  apply: [filters: ProductFilters]
  reset: []
}>()

const catalog = useCatalogStore()
await useAsyncData('filter-brands', () => catalog.fetchBrands())

const brandOptions = computed(() => catalog.brands.map((b) => ({ value: b.slug, label: b.name })))

const draft = reactive<ProductFilters>({ ...props.filters })
watch(
  () => props.filters,
  (next) => Object.assign(draft, next),
)
</script>

<template>
  <aside class="filters">
    <h2 class="filters__title">Filtrele</h2>

    <FormField label="Marka">
      <BaseSelect v-model="draft.brand" placeholder="Tüm markalar" :options="brandOptions" />
    </FormField>

    <FormField label="Fiyat aralığı (TL)">
      <div class="filters__price">
        <BaseInput v-model="draft.minPrice" placeholder="En az" />
        <BaseInput v-model="draft.maxPrice" placeholder="En çok" />
      </div>
    </FormField>

    <BaseButton block @click="emit('apply', { ...draft })">Uygula</BaseButton>
    <BaseButton block variant="outline" @click="emit('reset')">Temizle</BaseButton>
  </aside>
</template>

<style scoped>
.filters { display: grid; gap: 16px; align-content: start; }
.filters__title { margin: 0; font-size: 18px; }
.filters__price { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
</style>
