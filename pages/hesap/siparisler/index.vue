<script setup lang="ts">
definePageMeta({ layout: 'account', middleware: 'auth' })

useSeoMeta({ title: 'Siparişlerim | Çilek Klon', robots: 'noindex' })

const store = useOrdersStore()
const { orders, loading, error } = storeToRefs(store)

onMounted(() => store.load())
</script>

<template>
  <div>
    <h1 class="title">Siparişlerim</h1>

    <div v-if="loading" class="state"><BaseSpinner /></div>

    <div v-else-if="error" class="state">
      <p>{{ error }}</p>
      <BaseButton variant="outline" @click="store.load()">Tekrar Dene</BaseButton>
    </div>

    <div v-else-if="orders.length === 0" class="state">
      <p>Henüz siparişiniz yok.</p>
      <BaseButton variant="dark" @click="navigateTo('/')">Alışverişe başla</BaseButton>
    </div>

    <ul v-else class="list">
      <li v-for="o in orders" :key="o.id" class="row">
        <div>
          <strong>#{{ shortOrderId(o.id) }}</strong>
          <p class="row__meta">{{ formatDate(o.createdAt) }} · {{ o.items.length }} ürün</p>
        </div>
        <BaseBadge variant="success">{{ STATUS_LABELS[o.status] }}</BaseBadge>
        <BasePrice :value="o.total" />
        <NuxtLink :to="`/hesap/siparisler/${o.id}`" class="row__link">Detay</NuxtLink>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.title { margin: 0 0 20px; }
.state { display: grid; gap: 12px; justify-items: start; padding: 24px 0; }
.list { list-style: none; margin: 0; padding: 0; display: grid; gap: 8px; }
.row { display: grid; grid-template-columns: 1fr auto auto auto; gap: 16px; align-items: center; padding: 14px 16px; border: 1px solid var(--color-border); }
.row__meta { margin: 2px 0 0; font-size: 13px; color: var(--color-muted); }
.row__link { text-decoration: underline; }

@media (max-width: 600px) {
  .row { grid-template-columns: 1fr auto; }
}
</style>
