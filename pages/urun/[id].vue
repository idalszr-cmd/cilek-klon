<script setup lang="ts">
definePageMeta({ key: (route) => route.fullPath })

const route = useRoute()
const catalog = useCatalogStore()
const favorites = useFavoritesStore()
const { addProduct } = useCart()

const id = Number(route.params.id)
if (!Number.isInteger(id)) {
  throw createError({ statusCode: 404, statusMessage: 'Ürün bulunamadı', fatal: true })
}

const { data: product } = await useAsyncData(`product-${id}`, () =>
  catalog.fetchProduct(id).catch(() => null),
)
const item = product.value
if (!item) {
  throw createError({ statusCode: 404, statusMessage: 'Ürün bulunamadı', fatal: true })
}

const categories = await catalog.fetchCategories()
const category = categories.find((c) => c.id === item.categoryId)

useSeoMeta({
  title: `${item.name} | Çilek Klon`,
  description: item.description,
  ogTitle: `${item.name} | Çilek Klon`,
  ogDescription: item.description,
  ogImage: item.image,
})

// Ürün adındaki ölçüyü ayırır: "Lavanta Karyola (90x190 cm)" -> "90x190 cm"
const sizeOf = (name: string): string => name.match(/\((.+)\)$/)?.[1] ?? ''

// Aynı koleksiyon ve kategorideki farklı ölçüler ürünün varyantlarıdır
const { data: variants } = await useAsyncData(`variants-${id}`, async () => {
  if (!category || !sizeOf(item.name)) return []
  const res = await catalog.fetchProducts({ category: category.slug, limit: 48 })
  return res.data.filter((p) => p.brandId === item.brandId && sizeOf(p.name) !== '')
})

const { data: related } = await useAsyncData(`related-${id}`, () => catalog.fetchRelated(id).catch(() => []))

const quantity = ref(1)
</script>

<template>
  <div v-if="item" class="detail">
    <Breadcrumb
      :items="[
        { label: 'Ana Sayfa', to: '/' },
        ...(category ? [{ label: category.name, to: `/kategori/${category.slug}` }] : []),
        { label: item.name },
      ]"
    />

    <div class="detail__main">
      <ProductGallery :images="item.images" :alt="item.name" :discount="discountPercent(item.price, item.oldPrice)" />

      <div class="detail__info">
        <h1>{{ item.name }}</h1>
        <BaseRating :value="item.rating" :count="item.reviewCount" />
        <ProductPrice :price="item.price" :old-price="item.oldPrice" />
        <p>{{ item.description }}</p>

        <div v-if="(variants ?? []).length > 1" class="detail__variants">
          <span>Ölçü:</span>
          <NuxtLink
            v-for="v in variants"
            :key="v.id"
            :to="`/urun/${v.id}`"
            :class="['detail__variant', { 'detail__variant--active': v.id === item.id }]"
          >
            {{ sizeOf(v.name) }}
          </NuxtLink>
        </div>

        <BaseBadge v-if="item.stock === 0" variant="danger">Tükendi</BaseBadge>
        <BaseBadge v-else-if="item.stock < 5" variant="neutral">Son {{ item.stock }} ürün</BaseBadge>
        <BaseBadge v-else variant="success">Stokta</BaseBadge>

        <div class="detail__actions">
          <QuantitySelector v-model="quantity" :max="Math.max(1, item.stock)" />
          <BaseButton :disabled="item.stock === 0" @click="addProduct(item, quantity)">Sepete Ekle</BaseButton>
          <BaseButton variant="outline" @click="favorites.toggle(item.id)">
            {{ favorites.has(item.id) ? '♥ Favorilerde' : '♡ Favorilere Ekle' }}
          </BaseButton>
        </div>
      </div>
    </div>

    <BaseDivider />
    <ReviewSection :product-id="item.id" />

    <section v-if="(related ?? []).length > 0" class="detail__related">
      <h2>Benzer Ürünler</h2>
      <div class="grid">
        <ProductCard v-for="p in related" :key="p.id" :product="p" />
      </div>
    </section>
  </div>
</template>

<style scoped>
.detail__main { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; margin-top: 16px; }
.detail__info { display: grid; gap: 14px; align-content: start; }
.detail__info h1 { margin: 0; }
.detail__variants { display: flex; align-items: center; gap: 8px; }
.detail__variant { padding: 4px 12px; border: 1px solid var(--color-border); border-radius: 999px; font-size: 14px; }
.detail__variant--active { border-color: var(--color-primary); color: var(--color-primary); font-weight: 600; }
.detail__actions { display: flex; flex-wrap: wrap; gap: 12px; align-items: center; }
.detail__related { margin-top: 32px; }
.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 16px; }

@media (max-width: 768px) {
  .detail__main { grid-template-columns: 1fr; }
}
</style>
