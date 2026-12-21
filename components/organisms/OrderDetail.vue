<script setup lang="ts">
import type { Order } from '~/types'

interface Props {
  order: Order
}

defineProps<Props>()
</script>

<template>
  <section class="order">
    <header class="order__head">
      <div>
        <h2 class="order__title">Sipariş #{{ shortOrderId(order.id) }}</h2>
        <p class="order__date">{{ formatDate(order.createdAt) }}</p>
      </div>
      <BaseBadge variant="success">{{ STATUS_LABELS[order.status] }}</BaseBadge>
    </header>

    <ul class="order__items">
      <li v-for="i in order.items" :key="i.productId" class="order__item">
        <NuxtLink :to="`/urun/${i.productId}`">
          <BaseImage :src="i.image" :alt="i.name" />
        </NuxtLink>
        <div>
          <NuxtLink :to="`/urun/${i.productId}`" class="order__name">{{ i.name }}</NuxtLink>
          <p class="order__meta">{{ i.quantity }} adet × <BasePrice :value="i.price" /></p>
        </div>
        <BasePrice :value="i.price * i.quantity" />
      </li>
    </ul>

    <div class="order__grid">
      <div>
        <h3>Teslimat adresi</h3>
        <p class="order__meta">{{ order.address.fullName }} · {{ order.address.phone }}</p>
        <p class="order__meta">{{ order.address.line }}</p>
        <p class="order__meta">{{ order.address.district }} / {{ order.address.city }} {{ order.address.zip }}</p>
      </div>
      <div>
        <h3>Teslimat ve ödeme</h3>
        <p class="order__meta">{{ SHIPPING_LABELS[order.shipping] }}</p>
        <p class="order__meta">{{ PAYMENT_LABELS[order.payment] }}</p>
        <p v-if="order.note" class="order__meta">Not: {{ order.note }}</p>
      </div>
      <div class="order__totals">
        <div><span>Ürünler</span><BasePrice :value="order.subtotal" /></div>
        <div>
          <span>Kargo</span>
          <span v-if="order.shippingFee === 0">Ücretsiz</span>
          <BasePrice v-else :value="order.shippingFee" />
        </div>
        <div class="order__total"><span>Toplam</span><BasePrice :value="order.total" /></div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.order { display: grid; gap: 20px; }
.order__head { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
.order__title { margin: 0; }
.order__date { margin: 4px 0 0; color: var(--color-muted); font-size: 14px; }
.order__items { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; }
.order__item { display: grid; grid-template-columns: 80px 1fr auto; gap: 16px; align-items: center; padding-bottom: 12px; border-bottom: 1px solid var(--color-border); }
.order__name:hover { color: var(--color-primary); }
.order__meta { margin: 2px 0; font-size: 14px; color: #3a3a3a; }
.order__grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 24px; }
.order__grid h3 { margin: 0 0 8px; font-size: 16px; }
.order__totals { display: grid; gap: 6px; align-content: start; }
.order__totals > div { display: flex; justify-content: space-between; }
.order__total { font-weight: 700; padding-top: 8px; border-top: 1px solid var(--color-border); }
</style>
