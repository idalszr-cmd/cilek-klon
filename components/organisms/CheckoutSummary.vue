<script setup lang="ts">
interface Props {
  shippingFee?: number
}

const props = defineProps<Props>()

const cart = useCartStore()

const shipping = computed(() => props.shippingFee ?? shippingFor(cart.total))
const grandTotal = computed(() => cart.total + shipping.value)
const missing = computed(() => Math.max(0, FREE_SHIPPING_THRESHOLD - cart.total))
</script>

<template>
  <aside class="summary">
    <h2 class="summary__title">Sipariş Özeti</h2>

    <div class="summary__row">
      <span>Ürünler ({{ cart.count }})</span>
      <BasePrice :value="cart.total" />
    </div>
    <div class="summary__row">
      <span>Kargo</span>
      <span v-if="shipping === 0">Ücretsiz</span>
      <BasePrice v-else :value="shipping" />
    </div>
    <p v-if="shippingFee === undefined && missing > 0 && cart.total > 0" class="summary__hint">
      {{ missing }} TL daha ekleyin, kargo ücretsiz olsun.
    </p>

    <BaseDivider />
    <div class="summary__row summary__row--total">
      <span>Toplam</span>
      <BasePrice :value="grandTotal" />
    </div>

    <slot />
  </aside>
</template>

<style scoped>
.summary { display: grid; gap: 12px; align-content: start; padding: 16px; border: 1px solid var(--color-border); border-radius: var(--radius); background: var(--color-bg-soft); }
.summary__title { margin: 0; font-size: 18px; }
.summary__row { display: flex; justify-content: space-between; align-items: center; }
.summary__row--total { font-weight: 700; }
.summary__hint { margin: 0; font-size: 13px; color: var(--color-muted); }
</style>
