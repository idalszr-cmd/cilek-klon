<script setup lang="ts">
import type { Address, AddressInput, PaymentMethod, ShippingMethod } from '~/types'

definePageMeta({ layout: 'checkout', middleware: ['auth', 'cart-not-empty'] })

useSeoMeta({ title: 'Ödeme | Çilek Klon', robots: 'noindex' })

const STEPS = ['Adres', 'Kargo', 'Ödeme']

const cart = useCartStore()
const addresses = useAddressesStore()
const orders = useOrdersStore()
const toast = useToast()
const note = useState<string>('cart-note', () => '')

const step = ref(0)
const selectedId = ref('')
const shipping = ref<ShippingMethod>('standard')
const payment = ref<PaymentMethod>('cash-on-delivery')
const placing = ref(false)
const stepError = ref('')

const modalOpen = ref(false)
const editing = ref<Address | null>(null)

const selected = computed(() => addresses.items.find((a) => a.id === selectedId.value) ?? null)
const shippingFee = computed(() => shippingCost(shipping.value, cart.total))
const grandTotal = computed(() => cart.total + shippingFee.value)

const standardFee = computed(() => shippingCost('standard', cart.total))

onMounted(async () => {
  await addresses.load()
  if (!selectedId.value) selectedId.value = addresses.items[0]?.id ?? ''
})

const openNew = () => {
  editing.value = null
  modalOpen.value = true
}
const openEdit = (address: Address) => {
  editing.value = address
  modalOpen.value = true
}

const onSaved = (address: Address) => {
  modalOpen.value = false
  selectedId.value = address.id
  stepError.value = ''
}

const removeAddress = async (address: Address) => {
  try {
    await addresses.remove(address.id)
    if (selectedId.value === address.id) selectedId.value = addresses.items[0]?.id ?? ''
  } catch {
    toast.error('Adres silinemedi, tekrar deneyin.')
  }
}

const next = () => {
  stepError.value = ''
  if (step.value === 0 && !selected.value) {
    stepError.value = 'Devam etmek için bir teslimat adresi seçin veya ekleyin.'
    return
  }
  step.value = Math.min(step.value + 1, STEPS.length - 1)
}
const back = () => {
  stepError.value = ''
  step.value = Math.max(step.value - 1, 0)
}

const placeOrder = async () => {
  const address = selected.value
  if (!address) {
    step.value = 0
    stepError.value = 'Teslimat adresi seçilmedi.'
    return
  }
  const delivery: AddressInput = {
    title: address.title,
    fullName: address.fullName,
    phone: address.phone,
    city: address.city,
    district: address.district,
    zip: address.zip,
    line: address.line,
  }

  placing.value = true
  let orderId = ''
  try {
    orderId = await orders.place({
      items: cart.items.map((i) => ({ ...i })),
      address: delivery,
      shipping: shipping.value,
      payment: payment.value,
      subtotal: cart.total,
      shippingFee: shippingFee.value,
      total: grandTotal.value,
      note: note.value,
    })
  } catch {
    toast.error('Sipariş oluşturulamadı, tekrar deneyin.')
    placing.value = false
    return
  }

  // Sipariş alındı; sepet temizlenemese bile kullanıcı onay sayfasına gider
  try {
    await cart.clear()
  } catch {
    cart.reset()
  }
  note.value = ''
  placing.value = false
  await navigateTo(`/siparis/${orderId}`)
}
</script>

<template>
  <div class="checkout">
    <StepIndicator :steps="STEPS" :current="step" class="checkout__steps" />

    <div class="checkout__layout">
      <section class="checkout__panel">
        <template v-if="step === 0">
          <h1 class="checkout__title">Teslimat adresi</h1>

          <div v-if="addresses.loading" class="checkout__state"><BaseSpinner /></div>

          <p v-else-if="addresses.error" class="checkout__error" role="alert">{{ addresses.error }}</p>

          <template v-else-if="addresses.items.length === 0">
            <p class="checkout__hint">Kayıtlı adresiniz yok. Teslimat için bir adres ekleyin.</p>
            <AddressForm @saved="onSaved" @cancel="navigateTo('/sepet')" />
          </template>

          <template v-else>
            <div class="checkout__list">
              <AddressCard
                v-for="a in addresses.items"
                :key="a.id"
                :address="a"
                selectable
                :selected="a.id === selectedId"
                @select="selectedId = a.id"
                @edit="openEdit(a)"
                @remove="removeAddress(a)"
              />
            </div>
            <div>
              <BaseButton variant="outline" @click="openNew">Yeni adres ekle</BaseButton>
            </div>
          </template>
        </template>

        <template v-else-if="step === 1">
          <h1 class="checkout__title">Kargo yöntemi</h1>
          <div class="checkout__list" role="radiogroup" aria-label="Kargo yöntemi">
            <OptionCard
              title="Standart Teslimat"
              description="Yaklaşık 2 hafta içinde, ücretsiz kurulumla adresinize."
              :price="standardFee"
              :selected="shipping === 'standard'"
              @select="shipping = 'standard'"
            />
            <OptionCard
              title="Mağazadan Teslim"
              description="Size en yakın mağazadan siz teslim alın."
              :price="0"
              :selected="shipping === 'store-pickup'"
              @select="shipping = 'store-pickup'"
            />
          </div>
        </template>

        <template v-else>
          <h1 class="checkout__title">Ödeme yöntemi</h1>
          <div class="checkout__list" role="radiogroup" aria-label="Ödeme yöntemi">
            <OptionCard
              title="Kapıda Ödeme"
              description="Ürünleri teslim alırken ödersiniz."
              :selected="payment === 'cash-on-delivery'"
              @select="payment = 'cash-on-delivery'"
            />
            <OptionCard
              title="Havale / EFT"
              description="Sipariş sonrası gösterilen hesaba ödeme yaparsınız."
              :selected="payment === 'bank-transfer'"
              @select="payment = 'bank-transfer'"
            />
          </div>
          <p class="checkout__hint">Bu bir demo sitedir; kart bilgisi alınmaz ve gerçek ödeme yapılmaz.</p>
        </template>

        <p v-if="stepError" class="checkout__error" role="alert">{{ stepError }}</p>

        <div class="checkout__nav">
          <BaseButton v-if="step > 0" variant="outline" @click="back">Geri</BaseButton>
          <BaseButton v-if="step < STEPS.length - 1" variant="dark" @click="next">Devam et</BaseButton>
          <BaseButton v-else variant="primary" :loading="placing" @click="placeOrder">Siparişi tamamla</BaseButton>
        </div>
      </section>

      <CheckoutSummary :shipping-fee="shippingFee" />
    </div>

    <AddressModal :open="modalOpen" :address="editing" @close="modalOpen = false" @saved="onSaved" />
  </div>
</template>

<style scoped>
.checkout__steps { justify-content: center; margin-bottom: 24px; }
.checkout__layout { display: grid; grid-template-columns: 1fr 340px; gap: 32px; align-items: start; }
.checkout__panel { display: grid; gap: 16px; }
.checkout__title { margin: 0; font-size: 24px; }
.checkout__list { display: grid; gap: 10px; }
.checkout__state { padding: 24px 0; }
.checkout__hint { margin: 0; color: var(--color-muted); font-size: 14px; }
.checkout__error { margin: 0; padding: 10px 12px; background: #fdeceb; color: var(--color-danger); font-size: 14px; }
.checkout__nav { display: flex; gap: 8px; justify-content: flex-end; }

@media (max-width: 800px) {
  .checkout__layout { grid-template-columns: 1fr; }
}
</style>
