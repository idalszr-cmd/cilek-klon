<script setup lang="ts">
const catalog = useCatalogStore()

useSeoMeta({
  title: 'Çilek Klon | Çocuk, Genç ve Bebek Odası Mobilyaları',
  description: 'Karyola, dolap, çalışma masası ve aksesuarlarda çocuk, genç ve bebek odası mobilyaları. Kampanyalı ürünleri keşfedin.',
  ogTitle: 'Çilek Klon | Çocuk, Genç ve Bebek Odası Mobilyaları',
  ogDescription: 'Çocuk, genç ve bebek odası mobilyalarında en çok beğenilen ürünler ve kampanyalar.',
  ogImage: '/images/products/karyolalar.webp',
})

const [{ data: banners }, { data: campaigns }, { data: categories }, popular, newest] = await Promise.all([
  useAsyncData('home-banners', () => catalog.fetchBanners()),
  useAsyncData('home-campaigns', () => catalog.fetchCampaigns()),
  useAsyncData('home-categories', () => catalog.fetchCategories()),
  useProducts('home-popular', { limit: 8, sort: 'rating' }),
  useProducts('home-newest', { limit: 4, sort: 'newest' }),
])

const furniture = computed(() => (categories.value ?? []).filter((c) => !ACCESSORY_SLUGS.includes(c.slug)))
const accessories = computed(() => (categories.value ?? []).filter((c) => ACCESSORY_SLUGS.includes(c.slug)))
const collectionsBySegment = computed(() =>
  SEGMENTS.map((segment) => ({
    segment,
    items: catalog.brands.filter((b) => b.segment === segment),
  })),
)

await useAsyncData('home-brands', async () => {
  await catalog.fetchBrands()
  return true
})
</script>

<template>
  <div class="home">
    <HeroCarousel :banners="banners ?? []" />

    <div class="home__inner">
      <TrustBar />

      <section class="home__section">
        <h2 class="home__title">Ürün Grupları</h2>
        <div class="home__tiles">
          <CategoryTile
            v-for="c in furniture"
            :key="c.id"
            :name="c.name"
            :to="`/kategori/${c.slug}`"
            :image="categoryImage(c.slug)"
          />
        </div>
      </section>

      <section v-if="(campaigns ?? []).length > 0" class="home__section">
        <h2 class="home__title">Kampanyalar</h2>
        <div class="home__campaigns">
          <NuxtLink v-for="c in campaigns" :key="c.id" :to="`/kampanya/${c.slug}`" class="campaign">
            <DiscountBadge :percent="c.discountPercent" />
            <span class="campaign__title">{{ c.title }}</span>
            <span class="campaign__cta">Ürünleri gör</span>
          </NuxtLink>
        </div>
      </section>

      <section class="home__section">
        <h2 class="home__title">En Çok Beğenilenler</h2>
        <p v-if="popular.error.value" class="home__error">Ürünler yüklenemedi. API çalışıyor mu?</p>
        <div v-else class="home__grid">
          <ProductCard v-for="p in popular.data.value?.data ?? []" :key="p.id" :product="p" />
        </div>
      </section>

      <section class="home__section">
        <h2 class="home__title">Aksesuarlar</h2>
        <div class="home__tiles">
          <CategoryTile
            v-for="c in accessories"
            :key="c.id"
            :name="c.name"
            :to="`/kategori/${c.slug}`"
            :image="categoryImage(c.slug)"
          />
        </div>
      </section>

      <section class="home__section">
        <h2 class="home__title">Yeni Gelenler</h2>
        <div class="home__grid">
          <ProductCard v-for="p in newest.data.value?.data ?? []" :key="p.id" :product="p" />
        </div>
      </section>

      <section class="home__section">
        <h2 class="home__title">Koleksiyonlar</h2>
        <div class="home__collections">
          <div v-for="g in collectionsBySegment" :key="g.segment">
            <h3 class="home__segment">{{ g.segment }}</h3>
            <NuxtLink v-for="b in g.items" :key="b.id" :to="`/koleksiyon/${b.slug}`" class="home__collection">
              {{ b.name }}
            </NuxtLink>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.home { margin: -24px -16px 0; }
.home__inner { max-width: 1200px; margin: 0 auto; padding: 0 16px; }
.home__section { padding: 32px 0 8px; }
.home__title { font-size: 26px; margin: 0 0 20px; text-align: center; }
.home__tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 20px; }
.home__grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 20px; }
.home__error { text-align: center; color: var(--color-danger); }
.home__campaigns { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
.campaign {
  display: grid; justify-items: center; gap: 12px; padding: 28px 16px; text-align: center;
  background: var(--color-bg-soft); border: 1px solid var(--color-border);
}
.campaign:hover { border-color: var(--color-text); }
.campaign__title { font-size: 20px; }
.campaign__cta { font-size: 14px; text-decoration: underline; }
.home__collections { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 24px; }
.home__segment { margin: 0 0 8px; font-size: 18px; }
.home__collection { display: block; padding: 4px 0; color: var(--color-muted); }
.home__collection:hover { color: var(--color-primary); }
</style>
