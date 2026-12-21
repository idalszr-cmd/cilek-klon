<script setup lang="ts">
import type { Order } from '~/types'

definePageMeta({ layout: 'account', middleware: 'auth' })

useSeoMeta({ title: 'Sipariş Detayı | Çilek Klon', robots: 'noindex' })

const route = useRoute()
const orders = useOrdersStore()

const order = ref<Order | null>(null)
const loading = ref(true)
const failed = ref(false)

const load = async () => {
  loading.value = true
  failed.value = false
  try {
    order.value = await orders.fetchOne(String(route.params.id))
  } catch {
    failed.value = true
  } finally {
    loading.value = false
  }
}

onMounted(load)
</script>

<template>
  <div>
    <Breadcrumb
      :items="[
        { label: 'Siparişlerim', to: '/hesap/siparisler' },
        { label: 'Sipariş detayı' },
      ]"
    />

    <div v-if="loading" class="state"><BaseSpinner /></div>

    <div v-else-if="failed" class="state">
      <p>Sipariş yüklenemedi.</p>
      <BaseButton variant="outline" @click="load">Tekrar Dene</BaseButton>
    </div>

    <div v-else-if="!order" class="state">
      <p>Bu sipariş bulunamadı.</p>
      <NuxtLink to="/hesap/siparisler" class="state__link">Siparişlerime dön</NuxtLink>
    </div>

    <OrderDetail v-else :order="order" class="detail" />
  </div>
</template>

<style scoped>
.state { display: grid; gap: 12px; justify-items: start; padding: 24px 0; }
.state__link { text-decoration: underline; }
.detail { margin-top: 20px; }
</style>
