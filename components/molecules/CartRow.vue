<script setup lang="ts">
import type { CartLine } from '~/types'

interface Props {
  item: CartLine
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update-quantity': [quantity: number]
  remove: []
}>()

const lineTotal = computed(() => props.item.price * props.item.quantity)
</script>

<template>
  <div class="row">
    <div class="row__image">
      <BaseImage :src="item.image" :alt="item.name" />
    </div>
    <div class="row__info">
      <p class="row__name">{{ item.name }}</p>
      <p v-if="item.code" class="row__code">{{ item.code }}</p>
      <BaseButton variant="text" size="sm" @click="emit('remove')">Kaldır</BaseButton>
    </div>
    <div class="row__qty">
      <QuantitySelector :model-value="item.quantity" @update:model-value="emit('update-quantity', $event)" />
    </div>
    <div class="row__total">
      <BasePrice :value="lineTotal" />
    </div>
  </div>
</template>

<style scoped>
.row {
  display: grid;
  grid-template-columns: 126px 1fr 160px 140px;
  gap: 16px;
  align-items: center;
  padding: 24px 0;
  border-top: 1px solid var(--color-border);
}
.row__name { margin: 0 0 4px; font-weight: 700; }
.row__code { margin: 0 0 4px; color: var(--color-muted); }
.row__total { text-align: right; }
.row__total :deep(.price__current) { font-weight: 400; }

@media (max-width: 768px) {
  .row { grid-template-columns: 96px 1fr; }
  .row__qty { grid-column: 2; }
  .row__total { grid-column: 2; text-align: left; }
}
</style>
EOFv
cat > pages/sepet.vue <<'EOF'
<script setup lang="ts">
useSeoMeta({
  title: 'Alışveriş Sepetiniz | Çilek Klon',
  description: 'Sepetinizdeki ürünleri inceleyin ve siparişinizi tamamlayın.',
  robots: 'noindex',
})

const { items, total, loading, setQuantity, remove } = useCart()
const toast = useToast()

const note = useState<string>('cart-note', () => '')
const corporateInvoice = useState<boolean>('cart-corporate-invoice', () => false)
const acceptedContract = ref(false)
const acceptedPrivacy = ref(false)
const showAgreementError = ref(false)

const updateQuantity = async (productId: number, quantity: number) => {
  try {
    await setQuantity(productId, quantity)
  } catch {
    toast.error('Miktar güncellenemedi, tekrar deneyin.')
  }
}

const removeItem = async (productId: number, name: string) => {
  try {
    await remove(productId)
    toast.info(`${name} sepetten çıkarıldı.`)
  } catch {
    toast.error('Ürün çıkarılamadı, tekrar deneyin.')
  }
}

const goCheckout = () => {
  if (!acceptedContract.value || !acceptedPrivacy.value) {
    showAgreementError.value = true
    return
  }
  showAgreementError.value = false
  navigateTo('/odeme')
}
</script>

<template>
  <div class="cart">
    <h1 class="cart__title">Sepet</h1>
    <NuxtLink to="/" class="cart__continue">Alışverişe devam et</NuxtLink>

    <BaseSpinner v-if="loading" />

    <p v-else-if="items.length === 0" class="cart__empty">Sepetiniz boş.</p>

    <template v-else>
      <div class="cart__head">
        <span />
        <span />
        <span class="cart__label">Adet</span>
        <span class="cart__label cart__label--right">Toplam</span>
      </div>

      <CartRow
        v-for="i in items"
        :key="i.productId"
        :item="i"
        @update-quantity="updateQuantity(i.productId, $event)"
        @remove="removeItem(i.productId, i.name)"
      />

      <div class="cart__footer">
        <div class="cart__note">
          <label class="cart__label" for="order-note">Sipariş Notu</label>
          <BaseTextarea id="order-note" v-model="note" :rows="5" />
        </div>

        <div class="cart__checkout">
          <div class="cart__subtotal">
            <span class="cart__label">Alt Toplam</span>
            <BasePrice :value="total" />
          </div>
          <p class="cart__shipping">Kargo ve diğer bilgileriniz ödeme sayfasında tanımlanır.</p>

          <BaseCheckbox v-model="acceptedContract">
            <strong>Mesafeli Satış Sözleşmesi'ni okudum, onayladım</strong>
          </BaseCheckbox>
          <BaseCheckbox v-model="acceptedPrivacy">
            <strong>İnternet Sitesi Aydınlatma Metni'ni okudum</strong>
          </BaseCheckbox>
          <p v-if="showAgreementError" class="cart__error">Devam etmek için iki metni de onaylamalısınız.</p>

          <BaseButton variant="outline" size="lg" block @click="goCheckout">Ödeme adımına geç</BaseButton>

          <BaseCheckbox v-model="corporateInvoice">Kurumsal Fatura için Tıklayınız.</BaseCheckbox>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.cart { max-width: 780px; margin: 0 auto; }
.cart__title { text-align: center; font-size: 34px; margin: 16px 0 4px; }
.cart__continue { display: block; width: fit-content; margin: 0 auto 40px; border-bottom: 2px solid var(--color-border); font-size: 18px; }
.cart__empty { text-align: center; color: var(--color-muted); }
.cart__head { display: grid; grid-template-columns: 126px 1fr 160px 140px; gap: 16px; padding-bottom: 16px; }
.cart__label { text-transform: uppercase; letter-spacing: 0.18em; font-size: 14px; font-weight: 500; }
.cart__label--right { text-align: right; }
.cart__footer { display: grid; grid-template-columns: 1fr 1fr; gap: 32px; padding-top: 32px; border-top: 1px solid var(--color-border); }
.cart__note { display: grid; gap: 12px; align-content: start; }
.cart__checkout { display: grid; gap: 14px; justify-items: end; align-content: start; }
.cart__checkout > :deep(.btn) { justify-self: stretch; }
.cart__subtotal { display: flex; justify-content: space-between; align-items: baseline; width: 100%; }
.cart__shipping { margin: 0; font-size: 13px; color: var(--color-muted); text-align: right; }
.cart__error { margin: 0; color: var(--color-danger); font-size: 14px; text-align: right; }

@media (max-width: 768px) {
  .cart__head { display: none; }
  .cart__footer { grid-template-columns: 1fr; }
  .cart__checkout { justify-items: start; }
  .cart__shipping, .cart__error { text-align: left; }
}
</style>
