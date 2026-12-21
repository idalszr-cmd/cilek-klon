<script setup lang="ts">
useSeoMeta({
  title: 'En Yakın Mağaza | Çilek Klon',
  description: 'Şehrinizdeki mağazaları ve iletişim bilgilerini görün.',
  ogTitle: 'En Yakın Mağaza | Çilek Klon',
  ogDescription: 'Mağaza adresleri ve telefonları.',
})

const city = ref('')

const cityOptions = [...new Set(STORES.map((s) => s.city))].map((c) => ({ value: c, label: c }))
const visible = computed(() => STORES.filter((s) => !city.value || s.city === city.value))
</script>

<template>
  <div class="page">
    <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'En Yakın Mağaza' }]" />
    <h1 class="page__title">En Yakın Mağaza</h1>

    <div class="page__filter">
      <FormField label="Şehir">
        <BaseSelect v-model="city" placeholder="Tüm şehirler" :options="cityOptions" />
      </FormField>
    </div>

    <ul class="list">
      <li v-for="s in visible" :key="s.name" class="store">
        <strong>{{ s.name }}</strong>
        <span>{{ s.address }}, {{ s.city }}</span>
        <span class="store__phone">{{ s.phone }}</span>
      </li>
    </ul>
    <p v-if="visible.length === 0" class="page__empty">Bu şehirde mağaza bulunamadı.</p>
    <p class="page__note">Adresler ve telefonlar örnektir.</p>
  </div>
</template>

<style scoped>
.page { max-width: 760px; margin: 0 auto; }
.page__title { margin: 16px 0 24px; font-size: 32px; }
.page__filter { max-width: 280px; margin-bottom: 24px; }
.list { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; }
.store { display: grid; gap: 4px; padding: 16px; border: 1px solid var(--color-border); }
.store__phone { color: var(--color-muted); }
.page__empty { color: var(--color-muted); }
.page__note { margin-top: 24px; font-size: 13px; color: var(--color-muted); }
</style>
