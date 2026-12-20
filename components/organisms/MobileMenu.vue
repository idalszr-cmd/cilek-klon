<script setup lang="ts">
const ui = useUiStore()
const route = useRoute()
const catalog = useCatalogStore()

await useAsyncData('menu-data', async () => {
  await Promise.all([catalog.fetchCategories(), catalog.fetchBrands()])
  return true
})

const open = computed(() => ui.drawer === 'mobile-menu')
const expanded = ref('')

const toggle = (key: string) => {
  expanded.value = expanded.value === key ? '' : key
}

const collectionsOf = (segment: string) => catalog.brands.filter((b) => b.segment === segment)
const accessories = computed(() => catalog.categories.filter((c) => ACCESSORY_SLUGS.includes(c.slug)))
const furniture = computed(() => catalog.categories.filter((c) => !ACCESSORY_SLUGS.includes(c.slug)))

const onKey = (e: KeyboardEvent) => {
  if (e.key === 'Escape') ui.closeDrawer()
}

onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))

watch(
  () => route.fullPath,
  () => {
    if (open.value) ui.closeDrawer()
  },
)
</script>

<template>
  <div v-if="open" class="menu">
    <div class="menu__overlay" @click="ui.closeDrawer()" />
    <nav class="menu__panel" aria-label="Ana menü">
      <button type="button" class="menu__close" aria-label="Menüyü kapat" @click="ui.closeDrawer()">
        <BaseIcon name="close" :size="26" />
      </button>

      <div v-for="segment in SEGMENTS" :key="segment" class="menu__section">
        <button type="button" class="menu__row" @click="toggle(segment)">
          <span>{{ segment }}</span>
          <BaseIcon name="chevron-down" :size="20" :class="{ 'menu__chev--open': expanded === segment }" />
        </button>
        <div v-if="expanded === segment" class="menu__sub">
          <p class="menu__subtitle">Koleksiyonlar</p>
          <NuxtLink
            v-for="c in collectionsOf(segment)"
            :key="c.id"
            :to="`/koleksiyon/${c.slug}`"
            class="menu__link"
            @click="ui.closeDrawer()"
          >
            {{ c.name }}
          </NuxtLink>
        </div>
      </div>

      <div class="menu__section">
        <button type="button" class="menu__row" @click="toggle('aksesuar')">
          <span>Aksesuarlar</span>
          <BaseIcon name="chevron-down" :size="20" :class="{ 'menu__chev--open': expanded === 'aksesuar' }" />
        </button>
        <div v-if="expanded === 'aksesuar'" class="menu__sub">
          <NuxtLink
            v-for="c in accessories"
            :key="c.id"
            :to="`/kategori/${c.slug}`"
            class="menu__link"
            @click="ui.closeDrawer()"
          >
            {{ c.name }}
          </NuxtLink>
        </div>
      </div>

      <div class="menu__section">
        <button type="button" class="menu__row" @click="toggle('mobilya')">
          <span>Mobilyalar</span>
          <BaseIcon name="chevron-down" :size="20" :class="{ 'menu__chev--open': expanded === 'mobilya' }" />
        </button>
        <div v-if="expanded === 'mobilya'" class="menu__sub">
          <NuxtLink
            v-for="c in furniture"
            :key="c.id"
            :to="`/kategori/${c.slug}`"
            class="menu__link"
            @click="ui.closeDrawer()"
          >
            {{ c.name }}
          </NuxtLink>
        </div>
      </div>
    </nav>
  </div>
</template>

<style scoped>
.menu { position: fixed; inset: 0; z-index: 90; }
.menu__overlay { position: absolute; inset: 0; background: rgba(0, 0, 0, 0.5); }
.menu__panel { position: absolute; top: 0; right: 0; bottom: 0; width: 87%; max-width: 420px; background: #fff; padding: 16px 28px; overflow-y: auto; }
.menu__close { display: block; margin: 8px 0 24px auto; border: none; background: transparent; cursor: pointer; padding: 0; }
.menu__section { border-top: 1px solid var(--color-border); }
.menu__row {
  width: 100%; display: flex; align-items: center; justify-content: space-between;
  padding: 22px 0; border: none; background: transparent; font-family: inherit; font-size: 20px; cursor: pointer; text-align: left;
}
.menu__chev--open { transform: rotate(180deg); }
.menu__sub { display: grid; padding-bottom: 12px; }
.menu__subtitle { margin: 0 0 8px; padding-bottom: 8px; border-bottom: 1px solid var(--color-border); font-weight: 700; }
.menu__link { padding: 12px 0 12px 24px; font-size: 18px; }
.menu__link:hover { color: var(--color-primary); }
</style>
