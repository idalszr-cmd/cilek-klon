<script setup lang="ts">
import type { Order } from '~/types'

definePageMeta({ middleware: 'auth' })

useSeoMeta({ title: 'Siparişiniz Alındı | Çilek Klon', robots: 'noindex' })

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
  <div class="done">
    <div v-if="loading" class="done__state"><BaseSpinner /></div>

    <div v-else-if="failed" class="done__state">
      <p>Sipariş yüklenemedi.</p>
      <BaseButton variant="outline" @click="load">Tekrar Dene</BaseButton>
    </div>

    <div v-else-if="!order" class="done__state">
      <p>Bu sipariş bulunamadı.</p>
      <NuxtLink to="/" class="done__link">Ana sayfaya dön</NuxtLink>
    </div>

    <template v-else>
      <header class="done__head">
        <h1 class="done__title">Siparişiniz alındı</h1>
        <p class="done__lead">Teşekkürler! Sipariş numaranız <strong>#{{ shortOrderId(order.id) }}</strong>.</p>
        <p v-if="order.payment === 'bank-transfer'" class="done__note">
          Havale / EFT seçtiniz. Bu bir demo siteyse gerçek bir ödeme yapmanız gerekmez.
        </p>
      </header>

      <OrderDetail :order="order" />

      <div class="done__actions">
        <BaseButton variant="outline" @click="navigateTo('/hesap/siparisler')">Siparişlerim</BaseButton>
        <BaseButton variant="dark" @click="navigateTo('/')">Alışverişe devam et</BaseButton>
      </div>
    </template>
  </div>
</template>

<style scoped>
.done { max-width: 820px; margin: 0 auto; display: grid; gap: 24px; }
.done__state { display: grid; gap: 12px; justify-items: start; padding: 32px 0; }
.done__link { text-decoration: underline; }
.done__head { text-align: center; }
.done__title { margin: 0 0 8px; font-size: 32px; color: var(--color-success); }
.done__lead { margin: 0; font-size: 18px; }
.done__note { margin: 8px 0 0; color: var(--color-muted); font-size: 14px; }
.done__actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }
</style>
