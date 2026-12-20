<script setup lang="ts">
import type { Product } from '~/types'

interface Props {
  product: Product
}

const props = defineProps<Props>()

const favorites = useFavoritesStore()
const toast = useToast()
const { addProduct } = useCart()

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
    <button
      type="button"
      class="card__fav"
      :aria-label="favorites.has(product.id) ? 'Favorilerden çıkar' : 'Favorilere ekle'"
      @click="onFavorite"
    >
      {{ favorites.has(product.id) ? '♥' : '♡' }}
    </button>

    <NuxtLink :to="`/urun/${product.id}`" class="card__link">
      <BaseImage :src="product.image" :alt="product.name" />
      <h3 class="card__name">{{ product.name }}</h3>
    </NuxtLink>

    <BaseRating :value="product.rating" :count="product.reviewCount" />
    <ProductPrice :price="product.price" :old-price="product.oldPrice" />

    <BaseButton block size="sm" :disabled="product.stock === 0" @click="addProduct(product)">
      {{ product.stock === 0 ? 'Tükendi' : 'Sepete Ekle' }}
    </BaseButton>
  </article>
</template>

<style scoped>
.card { position: relative; display: grid; gap: 8px; padding: 12px; border: 1px solid var(--color-border); border-radius: var(--radius); background: #fff; }
.card__link { display: grid; gap: 8px; }
.card__name { margin: 0; font-size: 15px; font-weight: 600; }
.card__link:hover .card__name { color: var(--color-primary); }
.card__fav {
  position: absolute; top: 18px; right: 18px; z-index: 1; width: 32px; height: 32px;
  border: none; border-radius: 50%; background: rgba(255, 255, 255, 0.9);
  color: var(--color-primary); font-size: 18px; cursor: pointer;
}
</style>
