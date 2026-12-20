<script setup lang="ts">
useSeoMeta({
  title: 'Sepetim | Çilek Klon',
  description: 'Sepetinizdeki ürünleri inceleyin ve siparişinizi tamamlayın.',
  robots: 'noindex',
})

const { items, loading, setQuantity, remove } = useCart()
const toast = useToast()

const removeItem = async (productId: number, name: string) => {
  try {
    await remove(productId)
    toast.info(`${name} sepetten çıkarıldı.`)
  } catch {
    toast.error('Ürün çıkarılamadı, tekrar deneyin.')
  }
}

const goCheckout = () => navigateTo('/odeme')
</script>

<template>
  <div>
    <Breadcrumb :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Sepetim' }]" />
    <h1>Sepetim</h1>

    <BaseSpinner v-if="loading" />

    <div v-else-if="items.length === 0" class="empty">
      <p>Sepetiniz şu an boş.</p>
      <NuxtLink to="/"><BaseButton>Alışverişe Başla</BaseButton></NuxtLink>
    </div>

    <div v-else class="cart">
      <div class="cart__items">
        <template v-for="(i, index) in items" :key="i.productId">
          <CartItem
            :item="i"
            @update-quantity="setQuantity(i.productId, $event)"
            @remove="removeItem(i.productId, i.name)"
          />
          <BaseDivider v-if="index < items.length - 1" />
        </template>
      </div>

      <CheckoutSummary>
        <BaseButton block @click="goCheckout">Ödemeye Geç</BaseButton>
      </CheckoutSummary>
    </div>
  </div>
</template>

<style scoped>
.cart { display: grid; grid-template-columns: 1fr 340px; gap: 32px; margin-top: 16px; }
.empty { display: grid; gap: 12px; justify-items: start; padding: 32px 0; }

@media (max-width: 768px) {
  .cart { grid-template-columns: 1fr; }
}
</style>
