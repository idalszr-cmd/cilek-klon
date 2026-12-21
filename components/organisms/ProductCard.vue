<script setup lang="ts">
import type { Product } from '~/types'

interface Props {
  product: Product
}

const props = defineProps<Props>()

const favorites = useFavoritesStore()
const ui = useUiStore()
const toast = useToast()
const { addProduct } = useCart()

const discount = computed(() => discountPercent(props.product.price, props.product.oldPrice))

const onFavorite = async () => {
  try {
    await favorites.toggle(props.product.id)
  } catch {
    toast.error('Favoriler güncellenemedi, tekrar deneyin.')
  }
}
</script>

<template>
  <article class="card">
    <div class="card__media">
      <NuxtLink :to="`/urun/${product.id}`" class="card__image">
        <BaseImage :src="product.image" :alt="product.name" />
      </NuxtLink>

      <DiscountBadge v-if="discount > 0" :percent="discount" class="card__badge" />

      <button
        type="button"
        class="card__fav"
        :aria-label="favorites.has(product.id) ? 'Favorilerden çıkar' : 'Favorilere ekle'"
        @click="onFavorite"
      >
        {{ favorites.has(product.id) ? '♥' : '♡' }}
      </button>

      <button type="button" class="card__quick" @click="ui.openQuickView(product)">Hızlı Bak</button>

      <button
        type="button"
        class="card__add"
        :disabled="product.stock === 0"
        :aria-label="`${product.name} sepete ekle`"
        @click="addProduct(product)"
      >
        +
      </button>
    </div>

    <NuxtLink :to="`/urun/${product.id}`" class="card__name">{{ product.name }}</NuxtLink>
    <ProductPrice :price="product.price" :old-price="product.oldPrice" />
    <p v-if="product.stock === 0" class="card__soldout">Tükendi</p>
  </article>
</template>

<style scoped>
.card { display: grid; gap: 8px; align-content: start; }
.card__media { position: relative; }
.card__image { display: block; }
.card__badge { position: absolute; left: 8px; top: 8px; }
.card__fav {
  position: absolute; top: 8px; right: 8px; width: 32px; height: 32px;
  border: none; border-radius: 50%; background: rgba(255, 255, 255, 0.9);
  color: var(--color-primary); font-size: 18px; cursor: pointer;
}
.card__quick {
  position: absolute; left: 8px; right: 56px; bottom: 8px; padding: 8px; border: none;
  background: rgba(255, 255, 255, 0.92); font: inherit; font-size: 13px; cursor: pointer; opacity: 0;
}
.card__media:hover .card__quick, .card__quick:focus-visible { opacity: 1; }
@media (hover: none) { .card__quick { display: none; } }
.card__add {
  position: absolute; right: 8px; bottom: 8px; width: 40px; height: 40px;
  border: 1px solid var(--color-border); border-radius: 50%; background: #fff;
  font-size: 22px; line-height: 1; cursor: pointer;
}
.card__add:hover:not(:disabled) { background: var(--color-text); color: #fff; }
.card__add:disabled { opacity: 0.4; cursor: not-allowed; }
.card__name { font-size: 15px; }
.card__name:hover { color: var(--color-primary); }
.card__soldout { margin: 0; color: var(--color-danger); font-size: 13px; font-weight: 600; }
</style>
